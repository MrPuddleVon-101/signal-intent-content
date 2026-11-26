import { useState } from 'react'
import { Bars, Chapter, Fig, Note, Part, Stat, Stats, Term } from './paper'
import { Sup } from './lib'
import { Slider } from './Labs'

const RL: [string, number][] = [['2020', 6.62], ['2021', 10.19], ['2022', 13.71], ['2023', 16.12], ['2024', 17.72], ['2025', 19.19]]
const BOM: [string, number, string][] = [['Display parts', 50.8, '#2f5bff'], ['Qualcomm chips', 15.7, '#0d0e11'], ['Neural Band', 7.2, '#8fa4ff'], ['Everything else', 26.3, '#c9cdd6']]

function Donut() {
  let a = -Math.PI / 2
  const arc = (p: number) => { const a0 = a, a1 = a + p * Math.PI * 2; a = a1; const L = a1 - a0 > Math.PI ? 1 : 0, r = 80, R = 120; const P = (t: number, k: number) => `${120 + Math.cos(t) * k} ${120 + Math.sin(t) * k}`; return `M${P(a0, R)} A${R} ${R} 0 ${L} 1 ${P(a1, R)} L${P(a1, r)} A${r} ${r} 0 ${L} 0 ${P(a0, r)} Z` }
  return (
    <div className="donut">
      <svg viewBox="0 0 240 240" role="img" aria-label="Estimated bill of materials shares: display parts 50.8 percent, Qualcomm 15.7 percent, Neural Band 7.2 percent, everything else 26.3 percent.">{BOM.map(([k, v, c]) => <path key={k} d={arc(v / 100)} fill={c} />)}<text x="120" y="116" textAnchor="middle" className="dn-b">~51%</text><text x="120" y="138" textAnchor="middle">is the display</text></svg>
      <ul>{BOM.map(([k, v, c]) => <li key={k}><i style={{ background: c }} />{k}<b>{v}%</b></li>)}</ul>
    </div>
  )
}
/** Fixed price, short-run supply that cannot grow, demand that keeps rising. */
function Market() {
  const [dem, setDem] = useState(0.55), [cap, setCap] = useState(0.35)
  const W = 520, H = 300, P = 799, x = (q: number) => 40 + q * (W - 60), y = (p: number) => H - 30 - ((p - 300) / 900) * (H - 50)
  const D = (q: number) => 1150 - q * 900 + dem * 520 // demand curve: price buyers will pay
  const qd = Math.min(1, Math.max(0, (1150 + dem * 520 - P) / 900)), qs = cap, short = Math.max(0, qd - qs)
  const clear = Math.max(300, Math.min(1200, D(qs)))
  return (
    <div className="mkt">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`At $799, buyers want ${Math.round(qd * 100)} units and Meta can make ${Math.round(qs * 100)}. Shortage of ${Math.round(short * 100)}.`}>
        <line x1={x(0)} y1={y(300)} x2={x(1)} y2={y(300)} className="ax" /><line x1={x(0)} y1={y(300)} x2={x(0)} y2={y(1200)} className="ax" />
        <text x={x(1)} y={y(300) + 22} textAnchor="end">quantity of glasses</text><text x={x(0) + 6} y={y(1200) + 12}>price</text>
        {short > 0 && <rect x={x(qs)} y={y(P) - 8} width={x(qd) - x(qs)} height="16" className="gap" />}
        <path d={`M${x(0)} ${y(D(0))} L${x(1)} ${y(D(1))}`} className="dem" />
        <path d={`M${x(qs)} ${y(300)} L${x(qs)} ${y(1200)}`} className="sup" />
        <line x1={x(0)} x2={x(1)} y1={y(P)} y2={y(P)} className="pr" />
        <text x={x(1)} y={y(P) - 8} textAnchor="end" className="pr-t">price fixed at $799</text>
        <text x={x(qs) + 6} y={y(330)}>supply: what can be made</text><text x={x(0.02)} y={y(D(0)) - 8}>demand</text>
        {short > 0 && <text x={(x(qs) + x(qd)) / 2} y={y(P) + 26} textAnchor="middle" className="gap-t">shortage: waitlists</text>}
        <circle cx={x(qs)} cy={y(clear)} r="5" className="clr" /><text x={qs > 0.6 ? x(qs) - 8 : x(qs) + 8} y={y(clear) - 6} textAnchor={qs > 0.6 ? 'end' : 'start'} className="clr-t">price that would clear the market: ${Math.round(clear)}</text>
      </svg>
      <div className="row"><Slider label="Demand" min={0} max={1} step={0.01} value={dem} onChange={setDem} show={dem > 0.66 ? 'hot' : dem > 0.33 ? 'strong' : 'cool'} /><Slider label="Factory capacity" min={0.1} max={1} step={0.01} value={cap} onChange={setCap} show={cap < 0.4 ? 'tight' : cap < 0.75 ? 'growing' : 'plenty'} /></div>
    </div>
  )
}
/** A toy unit-economics model. Every input is a slider, because the real numbers are not public. */
function Unit() {
  const [cost, setCost] = useState(330), [retail, setRetail] = useState(0.25), [units, setUnits] = useState(1.5), [rd, setRd] = useState(1.5)
  const net = 799 * (1 - retail), margin = net - cost, profit = (margin * units * 1e6) / 1e9, be = margin > 0 ? (rd * 1e9) / margin / 1e6 : Infinity
  return (
    <div className="unit">
      <div className="u-in">
        <Slider label="Cost to build one" min={150} max={600} step={10} value={cost} onChange={setCost} show={`$${cost}`} />
        <Slider label="Retailer's share" min={0} max={0.45} step={0.01} value={retail} onChange={setRetail} show={`${Math.round(retail * 100)}%`} />
        <Slider label="Units sold" min={0.1} max={10} step={0.1} value={units} onChange={setUnits} show={`${units.toFixed(1)} million`} />
        <Slider label="Development cost to recover" min={0.2} max={10} step={0.1} value={rd} onChange={setRd} show={`$${rd.toFixed(1)} bn`} />
      </div>
      <div className="u-out">
        <p><span>Meta keeps per pair</span><b>${Math.round(net)}</b></p>
        <p><span>Contribution per pair</span><b className={margin < 0 ? 'neg' : ''}>${Math.round(margin)}</b></p>
        <p><span>Contribution from all sales</span><b className={profit < 0 ? 'neg' : ''}>${profit.toFixed(2)} bn</b></p>
        <p><span>Pairs needed to pay back development</span><b>{Number.isFinite(be) ? `${be.toFixed(1)} million` : 'never'}</b></p>
      </div>
    </div>
  )
}
export function ChMoney() {
  return (
    <Chapter id="money" n="06" kicker="Costs, budgets and markets" title="An $800 product from a division that loses about $19 billion a year."
      plain={<>The glasses cost $799 with the band. Making them is expensive, mostly because of the tiny screen inside the lens. Meta's research division behind them lost billions every year while building them. More people wanted them than Meta could make, so there were waitlists. Meta is betting that glasses will become the next phone.</>}>
      <Stats>
        <Stat v="$799" l="price, glasses and band" s={1} />
        <Stat v="$199" l="price of a replacement band" s={5} />
        <Stat v="$19.2" u="bn" l="Reality Labs operating loss in 2025" s={9} />
        <Stat v="7M+" l="Meta smart glasses sold by EssilorLuxottica in 2025, all models" s={10} />
      </Stats>
      <Part t="Where the money goes inside one pair.">
        <p>A <Term w="bill of materials">BOM: the list of every part in a product and what each costs. It does not include design, software, marketing or shipping.</Term> estimate from the teardown firm TechInsights says display-related parts make up about half of the cost of the parts. Qualcomm's chips are about a sixth. The Neural Band is only about 7%.<Sup n={6} /> In other words, the screen is expensive and the clever wristband is cheap to make: its value is in years of research and software.</p>
      </Part>
      <Fig n={15} t="Estimated share of the bill of materials." note="TechInsights estimate of shares. Dollar values were not published." wide><Donut /></Fig>
      <Part t="The research budget is enormous, and it is a long bet.">
        <p>Reality Labs, the part of Meta that builds glasses and headsets, has reported an operating loss every year since Meta started reporting it separately. In 2025 it lost about $19.2 billion on about $2.2 billion of revenue.<Sup n={9} /> Money already spent on research is a <Term w="sunk cost">money already spent that cannot be recovered. Good decisions look forward, so a sunk cost should not decide whether to continue.</Term>: the question for Meta is whether future sales and a future platform are worth the next dollar.</p>
      </Part>
      <Fig n={16} t="Reality Labs operating loss per year, billions of US dollars." wide>
        <Bars label="Reality Labs operating loss by year" max={20} unit=" bn" rows={RL.map(([y, v]) => [y, v] as [string, number])} accent={[5]} />
      </Fig>
      <Part t="Demand outran supply, and Meta chose waitlists over a higher price.">
        <p>Within months of launch, Meta said demand was far higher than planned and paused launches in the UK, France, Italy and Canada so it could keep serving US orders.<Sup n={8} /> Reports point to the waveguide lens as the hard part to make.<Sup n={21} /> In the short run, a factory cannot suddenly make more of a part that hard: supply is close to fixed. With the price held at $799, the result is a <Term w="shortage">when people want to buy more than is available at the current price. Signs: waitlists, sold-out stock, resale above list price.</Term>.</p>
        <p>Why not raise the price? Because Meta is not only selling glasses. It is building a <Term w="platform">a product others build on, like an app store. Each new user makes it more attractive to developers, and each new app makes it more attractive to users.</Term>, and a lower price grows the number of users faster. In the long run, EssilorLuxottica plans capacity of 10 million smart glasses a year by the end of 2026, which shifts supply to the right.<Sup n={10} /></p>
      </Part>
      <Fig n={17} t="Supply and demand at a fixed price. Push demand up, or build more factories." note="A teaching diagram. Curves are illustrative, not estimated from sales data." wide><Market /></Fig>
      <Part t="Complements, bundles and economies of scale.">
        <p>The glasses and band are <Term w="complements">goods used together: more demand for one raises demand for the other, like printers and ink.</Term>: the band is useless without the glasses, and the display is hard to use without the band, so they are sold as one <Term w="bundle">two products sold together for one price.</Term>. As factories make more, the cost per pair should fall, because tooling and design costs are spread over more units. That is an <Term w="economy of scale">lower average cost per unit as you make more units.</Term>. Industry analysts expect prices across smart glasses to keep falling as volumes grow.<Sup n={12} /></p>
      </Part>
      <Fig n={18} t="Budget it yourself: a toy model of what one pair earns." note="Every input is a guess you control. Meta does not publish its unit cost, retail terms or development budget for this product." wide><Unit /></Fig>
      <Part t="A market Meta currently leads.">
        <p>Smart glasses were the fastest-growing part of the headset and glasses market in 2025, which grew 44.4%, with Meta holding about 72% of it.<Sup n={11} /> IDC forecasts glasses with displays to grow from about 3 million units in 2026 to 12.2 million in 2030.<Sup n={12} /> A lead like that is valuable because of <Term w="network effects">a product becomes more useful the more people use it, for example messaging.</Term> and developer attention, but it is not permanent.</p>
      </Part>
      <Stats>
        <Stat v="+44.4" u="%" l="growth of the headset and glasses market in 2025" s={11} />
        <Stat v="72" u="%" l="Meta's share of that market in 2025" s={11} />
        <Stat v="12.2M" l="display glasses forecast for 2030, from 3M in 2026" s={12} />
      </Stats>
      <Note>Market figures are analyst estimates and forecasts, and they change. The cost model is a classroom tool, not a reconstruction of Meta's accounts.</Note>
    </Chapter>
  )
}
