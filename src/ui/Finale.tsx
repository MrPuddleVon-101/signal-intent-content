import { useS } from '../store'
import { Behind, Cue, goTo, Sup, Title, type SectionId } from './lib'
import { Dock } from './Hero'
import { SOURCES } from './sources'
import { LensHud } from './LensHud'
import { word } from './Figures'

const STEPS: [string, SectionId, number][] = [['Finger motion', 'try', 0], ['Muscle activity', 'skin', 0.2], ['Sensor pattern', 'compute', 0], ['Command', 'break', 0]]
export function Lens() {
  const last = useS((s) => s.glasses.lastEvent)
  return (
    <section id="lens" className="film" style={{ height: '420vh' }}>
      <div className="stick">
        <Behind><Title id="lens" from={0.36} to={0.44} className="tc up" text={'Look through it.'} /></Behind>
        <Behind><Title id="lens" from={0.76} to={1.02} className="tl sm" text={'It reads muscle.\nNot your fingers.\nNot your mind.'} /></Behind>
        <Cue id="lens" from={0.36} to={0.62} className="through"><LensHud big /></Cue>
        <Cue id="lens" from={0.82} to={1.02} className="finale">
          <ol className="chain">{STEPS.map(([t, id, p]) => <li key={t}><button onClick={() => goTo(id, p)}>{t}</button></li>)}</ol>
          <div className="row"><Dock />{last && <span className="tiny">{word(last)}</span>}</div>
        </Cue>
      </div>
    </section>
  )
}

const LIMITS = ['Muscle sources, tissue, contacts and noise are synthetic.', 'The arm, hand, band and glasses are generic geometry, not measured or verified products.', 'Eight contacts is our choice. The consumer layout is unknown to us.', 'The filter, features and template classifier are deliberately small.', 'No electrodes are involved. Nothing on this page reads your real muscles.', 'Scores are template comparisons. No accuracy is claimed for any product.']

const ROWS: [string, React.ReactNode, string][] = [
  ['Channels', <>16 bipolar, research band<Sup n={3} /></>, '8, chosen for clarity'],
  ['Sampling', <>2 kHz<Sup n={3} /></>, '1 kHz, simulated'],
  ['Decoder', <>Convolution then LSTM<Sup n={3} /></>, 'RMS windows and templates'],
  ['Learned from', <>162 to 6,627 people, by task<Sup n={3} /></>, '12 synthetic examples per class'],
  ['Runs on', <>On-device<Sup n={2} /></>, 'Your browser'],
  ['Consumer internals', <>Not publicly established</>, 'Not modelled'],
]
export function Credits() {
  return (
    <section id="credits" className="credits">
      <header className="cr-top">
        <div className="cr-intro"><p className="cr-k">Sources and credits</p><h2>Every number on this page points here.</h2><p>{SOURCES.length} sources. Each small number in the text links to one of them.</p></div>
        <figure className="cr-fig"><img className="cr-photo" src="./img/real/demo.webp" alt="Mark Zuckerberg in glasses, pinching, wearing the band" loading="lazy" decoding="async" /><figcaption className="tiny">Meta introduced its display glasses and Neural Band in September 2025.<Sup n={1} /> Press photograph. No endorsement implied.</figcaption></figure>
      </header>
      <ol className="src">{SOURCES.map(([t, by, u, s], i) => <li key={u} id={`source-${i + 1}`} tabIndex={-1}><a href={u} target="_blank" rel="noreferrer">{t}</a><span>{by}. {s}</span></li>)}</ol>
      <div className="cr-more">
        <div><h3>Research and this page</h3><table><thead><tr><th scope="col"> </th><th scope="col">Published</th><th scope="col">Here</th></tr></thead><tbody>{ROWS.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div>
        <div><h3>Limits</h3><ul className="limits">{LIMITS.map((l) => <li key={l}>{l}</li>)}</ul></div>
        <div><h3>Credits</h3><p className="tiny">Global Virtual Hackathon 2026. Independent, not affiliated with Meta, Ray-Ban or EssilorLuxottica. Hand mesh: WebXR generic hand, MIT, Amazon. Type: Unbounded and Host Grotesk, SIL OFL. Portrait: Jeff Sainlar, Meta, <a href="https://commons.wikimedia.org/wiki/File:Mark_Zuckerberg_(2025).jpg" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>, cropped, toned, and composited with a product photograph of the glasses; our version is shared under the same licence. Product, lifestyle and research wristband photographs: Meta press images. Conference photograph: press. Forearm anatomy: Gray's Anatomy, public domain. Press image rights to be confirmed before publication. No endorsement implied.</p></div>
      </div>
      <button className="again" onClick={() => goTo('try')}>again</button>
    </section>
  )
}
export function Legend() {
  return <dl className="legend"><div><dt className="tag doc">Publicly documented</dt><dd>Anything with a footnote number. It points to the source that supports it.</dd></div><div><dt className="tag sim">Our simulation</dt><dd>Every waveform, envelope, pattern, score and command. Computed here, in model units.</dd></div><div><dt className="tag concept">Conceptual artwork</dt><dd>The hand, muscle fibres, exploded band, glasses and lightning.</dd></div></dl>
}
