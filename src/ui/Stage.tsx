import { useRef } from 'react'
import { world } from '../world/shared'
import { Behind, Cue, onScreen, progress, Sup, Title, useFrame } from './lib'

type Row = [string, string, number?]
/** One part at a time, the way a watchmaker would explain it. Consumer facts where Meta published them, research facts labelled as such. */
const PARTS: { k: 'sleeve' | 'frame' | 'flex' | 'contacts' | 'core'; n: string; job: string; rows: Row[]; why: string; a: number; b: number }[] = [
  { k: 'sleeve', n: 'The strap', job: 'Holds every contact against your skin with even pressure, all day.', a: 0.625, b: 0.67,
    rows: [['Material', 'Vectran textile, the fibre used on Mars rover crash pads', 1], ['Water', 'IPX7', 1], ['Sizes', 'Three. Between sizes, pick the smaller', 5]],
    why: 'A loose strap lifts the contacts off the skin and the signal weakens. Fit is part of the electronics.' },
  { k: 'frame', n: 'The frame', job: 'Keeps the contacts at fixed distances, so the same muscle lands on the same contact every time.', a: 0.67, b: 0.71,
    rows: [['Research band', '48 electrodes wired as 16 pairs', 3], ['Spacing', '20 mm between the two contacts of a pair', 3], ['Consumer layout', 'Not published']],
    why: 'Spacing decides what each pair hears: close pairs hear the muscle right underneath, wide pairs hear more of the arm.' },
  { k: 'flex', n: 'The signal path', job: 'Carries voltages of a few millionths of a volt from the contacts to the amplifier without picking up noise.', a: 0.71, b: 0.745,
    rows: [['Amplification', '190 times, research band', 3], ['Noise floor', '2.46 μV rms', 3], ['Sampling', '2,000 times a second per channel', 3]],
    why: 'The muscle signal is tiny. Every millimetre of wire is an antenna for mains hum, so the path is short and shielded.' },
  { k: 'contacts', n: 'The contacts', job: 'Touch the skin and pick up the voltage of the muscles underneath. Dry: no gel, no skin preparation.', a: 0.745, b: 0.785,
    rows: [['Research band', 'Gold-plated brass, 6.5 mm across', 3], ['Consumer band', 'Stainless steel and elastomer construction', 5], ['Signal size', 'Up to about 10 mV peak to peak', 16]],
    why: 'Dry contacts are what make a consumer product possible. Medical EMG usually needs gel and sticky pads.' },
  { k: 'core', n: 'The pod', job: 'Turns the signal into a gesture on the device, buzzes to confirm it, and sends the command to the glasses.', a: 0.785, b: 0.845,
    rows: [['Size', '25.9 × 35 × 14.3 mm', 5], ['Battery', 'Up to 18 hours', 1], ['Feedback', 'Haptic', 5], ['Share of parts cost', 'About 7% for the whole band', 6]],
    why: 'Decoding runs on the band itself, so raw muscle signals do not need to leave your wrist.' },
]
export function Stage() {
  const tags = useRef<Record<string, HTMLDivElement | null>>({}), lines = useRef<Record<string, SVGLineElement | null>>({})
  useFrame(() => {
    if (!onScreen('band')) return
    const p = progress('band'), w = world.w
    if (w && p > 0.48 && p < 0.62) for (const { k } of PARTS) { const t = tags.current[k]; if (t) { const q = w.part(k); t.style.transform = `translate3d(${q.x}px,${q.y}px,0)` } }
    // a fine line from the part on screen to its panel
    if (w && p > 0.6 && p < 0.86) for (const { k, a, b } of PARTS) { const l = lines.current[k]; if (!l) continue; const on = p > a && p < b; l.style.opacity = on ? '1' : '0'; if (on) { const q = w.part(k); l.setAttribute('x1', String(q.x)); l.setAttribute('y1', String(q.y)) } }
  })
  return (
    <section id="band" className="film" style={{ height: '1000vh' }}>
      <div className="stick">
        <Title id="band" from={0.015} to={0.085} className="bl xs" text={'This is all it needs.'} />
        <Behind><Title id="band" from={0.13} to={0.33} className="cl xs dark" text={'No buttons.\nNo screen.\nNo camera\npointed at you.'} /></Behind>
        <Behind><Title id="band" from={0.49} to={0.6} className="tc xs dark" text={'Five parts. One reading.'} /></Behind>
        <Cue id="band" from={0.51} to={0.6} className="layer-tags dark">{PARTS.map(({ k, n }, i) => <div key={k} className={`ptag ${k}`} style={{ '--i': i } as never} ref={(e) => { tags.current[k] = e }}><b>{n.replace('The ', '')}</b></div>)}</Cue>
        <svg className="leader" aria-hidden="true">{PARTS.map(({ k }) => <line key={k} ref={(e) => { lines.current[k] = e }} x2="62%" y2="34%" />)}</svg>
        {PARTS.map((x, i) => (
          <Cue key={x.k} id="band" from={x.a} to={x.b} className="anal">
            <p className="an-i">{String(i + 1).padStart(2, '0')} / 05</p>
            <h3>{x.n}</h3>
            <p className="an-j">{x.job}</p>
            <dl>{x.rows.map(([k, v, s]) => <div key={k}><dt>{k}</dt><dd>{v}{s ? <Sup n={s} /> : null}</dd></div>)}</dl>
            <p className="an-w"><b>Why it matters</b>{x.why}</p>
          </Cue>
        ))}
        <Title id="band" from={0.865} to={0.965} className="cl xs" text={'What it reads\nis electricity.'} />
        <Cue id="band" from={0.13} to={0.6} className="foot-r dark"><p className="tiny">Our conceptual 3D model, not a verified teardown</p></Cue>
      </div>
    </section>
  )
}
