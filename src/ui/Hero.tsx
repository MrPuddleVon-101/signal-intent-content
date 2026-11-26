import { useS } from '../store'
import { GESTURE_LABEL, type Gesture } from '../model/types'
import { Btn, Cue, Sup, Title } from './lib'
import { fmt, LiveTraces, word } from './Figures'

const ALT: Gesture[] = ['left', 'right', 'rest']
export function Dock({ first = false }: { first?: boolean }) {
  const playing = useS((s) => s.playing), run = useS((s) => s.run), n = useS((s) => s.seedCounter)
  return (
    <div className="dock">
      <Btn aria-disabled={playing} onClick={() => run('pinch')}>{first && n === 0 ? 'Try a pinch' : 'Pinch'}</Btn>
      {ALT.map((g) => <button key={g} className="alt" aria-disabled={playing} onClick={() => run(g)}><svg viewBox="0 0 20 20" aria-hidden="true">{g === 'left' ? <path d="M12 4L6 10l6 6" /> : g === 'right' ? <path d="M8 4l6 6-6 6" /> : <path d="M4 10h12" />}</svg><span>{GESTURE_LABEL[g]}</span></button>)}
    </div>
  )
}
export function Hero() {
  const trial = useS((s) => s.trial), playing = useS((s) => s.playing), done = useS((s) => s.eventDone), run = useS((s) => s.run), n = useS((s) => s.seedCounter)
  const e = trial?.decision.event ?? null
  return (
    <section id="try" className="film" style={{ height: '560vh' }}>
      <div className="stick">
        <Title id="try" from={-1} to={0.1} as="h1" className="hero-title" text={'Your fingers move.\nYour wrist\ngives them away.'} />
        <Cue id="try" from={-1} to={0.1} className="hero-foot">
          <div className="hf-l">
            <Btn aria-disabled={playing} onClick={() => run('pinch')}>{n === 0 ? 'Try a pinch' : 'Pinch again'}</Btn>
            <p className="hf-say">Press it. The hand pinches, and you see what a band on that wrist would pick up.</p>
          </div>
          <div className={`hf-m ${trial ? 'on' : ''}`}><p className="hf-k">8 sensors around the wrist, simulated</p><LiveTraces /></div>
          <div className="hf-r" aria-hidden="true"><p className="hf-k">The band decides</p>
            <div className="verb">{trial && done ? <div key={trial.id} className={e ? 'hit' : 'no'}><b>{e ? word(e) : 'nothing'}</b><span>{e ? `match ${fmt(trial.decision.scores[trial.decision.ranked[0]])}` : 'not sure enough'}</span></div> : <span className="verb-wait">{playing ? 'listening' : 'waiting for a gesture'}</span>}</div></div>
        </Cue>
        <Cue id="try" from={0.15} to={0.52} className="zk">
          <p className="zk-k">September 2025</p>
          <h2>Meta put a screen inside a pair of glasses.</h2>
          <p className="zk-s">Meta Ray-Ban Display, sold with the Meta Neural Band. Mark Zuckerberg showed both on stage.<Sup n={1} /></p>
          <p className="zk-h"><i />Sweep across his face</p>
          <p className="tiny">Photo Jeff Sainlar, CC BY-SA 4.0. Glasses composited in by us.</p>
        </Cue>
        <Title id="try" from={0.6} to={1.1} className="fr-l xs dark" text={'A screen\nyou cannot\ntouch.'} />
        <Title id="try" from={0.66} to={1.1} className="fr-r xs dark" text={'So the mouse\nmoved to\nyour wrist.'} />
        <div className="sr" aria-live="polite">{done && trial ? `${e ?? 'No confident command. The glasses do nothing.'} ${trial.decision.reason} The band does not need to see your fingers. It recognises a pattern at your wrist.` : ''}</div>
      </div>
    </section>
  )
}
