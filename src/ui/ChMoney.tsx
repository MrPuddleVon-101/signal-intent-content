import { useState } from 'react'
import { Beat, Chapter, Facts, Fig, Note, Stat, Stats, Term } from './paper'
import { Slider } from './Labs'
import { Sup } from './lib'

const RL: [string, number][] = [['2020', 6.62], ['2021', 10.19], ['2022', 13.71], ['2023', 16.12], ['2024', 17.72], ['2025', 19.19]]
const BOM: [string, number][] = [['Display parts', 50.8], ['Qualcomm chips', 15.7], ['Neural Band', 7.2], ['Everything else', 26.3]]

/** One bar, split by share. */
function Split() {
  return (
    <div className="split100" role="img" aria-label="Estimated share of the parts cost: display 50.8 percent, Qualcomm chips 15.7, Neural Band 7.2, everything else 26.3.">
      <div className="s-bar">{BOM.map(([k, v], i) => <i key={k} className={`s${i}`} style={{ width: `${v}%` }}><b>{v}%</b></i>)}</div>
      <div className="s-key">{BOM.map(([k, v], i) => <span key={k} style={{ width: `${v}%` }} className={`s${i}`}>{k}</span>)}</div>
    </div>
  )
}
/** Columns with the value on top. */
function Columns() {
  return (
    <div className="cols" role="img" aria-label="Reality Labs operating loss by year, billions of dollars: 2020 6.62, 2021 10.19, 2022 13.71, 2023 16.12, 2024 17.72, 2025 19.19.">
      {RL.map(([y, v], i) => <div key={y} className={i === RL.length - 1 ? 'hot' : ''}><b>{v.toFixed(1)}</b><i style={{ height: `${(v / 20) * 100}%` }} /><span>{y}</span></div>)}
    </div>
  )
}
/** A budget exercise. Every input is a slider because the real figures are not public. */
function Budget() {
  const [cost, setCost] = useState(330), [retail, setRetail] = useState(0.25), [rd, setRd] = useState(1.5)
  const net = 799 * (1 - retail), margin = net - cost, be = margin > 0 ? (rd * 1e9) / margin / 1e6 : Infinity
  return (
    <div className="budget">
      <div className="b-in">
        <Slider label="Cost to build one pair" min={150} max={600} step={10} value={cost} onChange={setCost} show={`$${cost}`} />
        <Slider label="Retailer's cut of $799" min={0} max={0.45} step={0.01} value={retail} onChange={setRetail} show={`${Math.round(retail * 100)}%`} />
        <Slider label="Development to pay back" min={0.2} max={10} step={0.1} value={rd} onChange={setRd} show={`$${rd.toFixed(1)}bn`} />
      </div>
      <div className="b-out">
        <p><span>Meta receives</span><b>${Math.round(net)}</b></p>
        <p><span>Left after building it</span><b className={margin < 0 ? 'neg' : ''}>${Math.round(margin)}</b></p>
        <p><span>Pairs to pay back development</span><b>{Number.isFinite(be) ? `${be.toFixed(1)}M` : 'never'}</b></p>
      </div>
    </div>
  )
}
export function ChMoney() {
  return (
    <Chapter id="money" n="06" kicker="Costs, budgets, markets" title="An $800 product from a division losing $19 billion a year."
      plain={<>The screen in the lens is the expensive part. The research division behind the glasses loses billions a year. More people wanted them than Meta could make. Meta is betting glasses become the next phone.</>}>
      <Stats>
        <Stat v="$799" l="glasses and band" s={1} />
        <Stat v="$199" l="replacement band" s={5} />
        <Stat v="$19.2" u="bn" l="Reality Labs loss, 2025" s={9} />
      </Stats>
      <Beat n="6.1" t="Half the parts cost is the screen.">
        <Facts items={[[<Term w="Bill of materials">BOM: the cost of every part inside a product. It leaves out design, software, marketing and shipping.</Term>, 'estimate: display parts are about half, the band only 7%.', 6]]} />
        <Fig n={13} t="Estimated share of the parts cost, glasses and band together." note="TechInsights teardown estimate. Dollar values were not published.">
          <Split />
        </Fig>
        <Facts items={[['Read it', 'the clever wristband is cheap to make. Its value is years of research and software.']]} />
      </Beat>
      <Beat n="6.2" t="The research bill keeps growing.">
        <Fig n={14} t="Reality Labs operating loss per year, billions of US dollars." note={<>Reality Labs builds Meta's glasses and headsets. 2025 revenue was about $2.2 billion.<Sup n={9} /></>}>
          <Columns />
        </Fig>
        <Facts items={[
          [<Term w="Sunk cost">money already spent that cannot be recovered. Good decisions look forward.</Term>, 'past spending should not decide the next dollar; future sales should.'],
          ['Platform', 'Meta wants glasses to be the next phone, with its apps and services on top.'],
        ]} />
      </Beat>
      <Beat n="6.3" t="Demand beat supply.">
        <Facts items={[
          ['Paused', 'launches in the UK, France, Italy and Canada, to keep serving US orders.', 8],
          ['Bottleneck', 'the waveguide lens, which is hard to manufacture.', 21],
          ['Waitlists', 'Meta kept the price at $799 and let buyers wait.', 8],
          ['10M a year', 'smart glasses capacity planned by EssilorLuxottica by the end of 2026.', 10],
        ]} />
      </Beat>
      <Beat n="6.4" t="Budget one pair yourself.">
        <Fig n={15} t="A budget exercise: what one pair earns, and how many pay back development." note="Every input is a guess you control. Meta does not publish its unit cost, retail terms or development budget for this product.">
          <Budget />
        </Fig>
      </Beat>
      <Beat n="6.5" t="Meta leads a fast-growing market.">
        <Stats>
          <Stat v="+44%" l="headset and glasses market growth, 2025" s={11} />
          <Stat v="72%" l="Meta's share of that market" s={11} />
          <Stat v="7M+" l="Meta smart glasses sold, 2025" s={10} />
        </Stats>
        <Facts items={[
          [<Term w="Economies of scale">the more you make, the cheaper each one gets.</Term>, 'analysts expect smart glasses prices to keep falling as volumes grow.', 12],
          ['12.2M', 'display glasses forecast for 2030, up from 3M in 2026.', 12],
        ]} />
      </Beat>
      <Note>Market figures are analyst estimates and forecasts. The budget exercise is a classroom tool, not Meta's accounts.</Note>
    </Chapter>
  )
}
