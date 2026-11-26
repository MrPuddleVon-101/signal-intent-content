import { useMemo, useState, type ReactNode } from 'react'
import { DEMO_SEED, useS, store } from '../store'
import { runTrial, type Trial } from '../model/trial'
import { createRecording, DEFAULT_TRIAL } from '../model/generator'
import { decode } from '../model/decoder'
import { DEFAULT_DECODER } from '../model/templates'
import { GESTURE_LABEL, type Gesture } from '../model/types'
import { Title } from './lib'
import { explain, fmt, Iris, Scores, verdict, word } from './Figures'
import { Say, Slider } from './Labs'

const TABS: [string, string][] = [['Timing', 'Does the order matter?'], ['Sensitivity', 'How sure should it be?'], ['Sensors', 'How many does it need?'], ['One change', 'What breaks a pinch?']]
export function Explore() {
  const [tab, setTab] = useState(0)
  return (
    <section id="explore" className="lab explore">
      <Title id="explore" from={-1.2} to={9} text={'Four experiments.'} className="flow" />
      <p className="ex-lead">Each one changes a single thing and shows how our teaching decoder reacts. Pick a question, follow the instruction, then read what happened.</p>
      <div className="ex-tabs" role="tablist" aria-label="Experiments">
        {TABS.map(([t, q], i) => <button key={t} role="tab" id={`tab-${i}`} aria-selected={tab === i} aria-controls="ex-panel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}
          onKeyDown={(e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = (tab + d + TABS.length) % TABS.length; setTab(n); document.getElementById(`tab-${n}`)?.focus() } }}><span>{i + 1}</span><b>{t}</b><em>{q}</em></button>)}
      </div>
      <div className="ex-panel" id="ex-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>{tab === 0 && <Order />}{tab === 1 && <Doubt />}{tab === 2 && <Touch />}{tab === 3 && <Compare />}</div>
    </section>
  )
}
/** The three parts every experiment shares: what to do, what happened, what it means. */
const Do = ({ children }: { children: ReactNode }) => <p className="ex-do"><span>Do</span>{children}</p>
const Saw = ({ children }: { children: ReactNode }) => <p className="ex-saw"><span>Result</span>{children}</p>
const Means = ({ children }: { children: ReactNode }) => <p className="ex-means"><span>So</span>{children}</p>
const RING = 'Ring: the 8 sensors go round the circle, time runs outward, brighter means stronger.'
const Seg = ({ items, at, set, label }: { items: string[]; at: number; set: (i: number) => void; label: string }) => <div className="seg" role="group" aria-label={label}>{items.map((x, i) => <button key={x} aria-pressed={at === i} onClick={() => set(i)}>{x}</button>)}</div>
const GS: Gesture[] = ['left', 'right']
const ORDERS = [{ n: 'Forward', o: [0, 1, 2, 3] }, { n: 'Backward', o: [3, 2, 1, 0] }, { n: 'Shuffled', o: [2, 0, 3, 1] }]
function Order() {
  const [g, setG] = useState(0), [o, setO] = useState(0)
  const t = useMemo(() => runTrial({ requestedGesture: GS[g], seed: 64 }, { ...DEFAULT_DECODER, windowOrder: ORDERS[o].o }), [g, o])
  const e = t.decision.event, v = verdict(t)
  return <div className="stage"><figure className="ex-fig"><Iris features={t.decision.features} label="Swipe pattern with its time windows reordered" className="xl" /><figcaption>{RING}</figcaption></figure>
    <div className="stage-r">
      <Do>Pick a swipe, then play its four moments of time forward, backward or shuffled. The muscles and their strength stay exactly the same.</Do>
      <Seg label="Swipe" items={['Swipe left', 'Swipe right']} at={g} set={setG} /><Seg label="Time order" items={ORDERS.map((x) => x.n)} at={o} set={setO} />
      <Say t={t} />
      <Saw>{GESTURE_LABEL[GS[g]]}, played {ORDERS[o].n.toLowerCase()}: the band {e ? `sends "${word(e)}"` : 'sends nothing'}. {v.kind === 'ok' ? 'Correct.' : v.kind === 'miss' ? 'Missed.' : 'Wrong command.'}</Saw>
      <Means>Left and right swipes use similar muscles in a different order. A gesture is a short sequence, not a snapshot, so the decoder has to read time.</Means>
    </div></div>
}
/** Forty-eight recordings, decoded again every time the threshold moves. */
const BATCH = (['rest', 'pinch', 'left', 'right'] as Gesture[]).flatMap((g, gi) => Array.from({ length: 12 }, (_, i) => ({ g, cfg: { ...DEFAULT_TRIAL, requestedGesture: g, seed: 3000 + gi * 100 + i, intensity: g === 'rest' ? 1 : 0.26 + (i / 11) * 0.8, placementAngle: g === 'rest' ? 0 : (i * 7) % 33, noiseLevel: 1 + (i % 3) * 0.3, contactQuality: 1 - ((i * 5) % 12) / 80 } })))
function Doubt() {
  const [sens, setSens] = useState(0.5)
  const thr = 0.88 - sens * 0.56, margin = 0.2 - sens * 0.18, gate = 0.26 - sens * 0.24
  const recs = useMemo(() => BATCH.map((b) => createRecording(b.cfg)), [])
  const out = useMemo(() => recs.map((r, i) => verdict({ config: BATCH[i].cfg, decision: decode(r, { ...DEFAULT_DECODER, threshold: thr, margin, gate, stableFrames: sens > 0.85 ? 2 : 3 }) } as Trial)), [recs, thr, margin, gate, sens])
  const n = (k: string) => out.filter((o) => o.kind === k).length
  const lo = sens < 0.35, hi = sens > 0.7
  return <div className="stage"><figure className="ex-fig"><div className="matrix" role="img" aria-label={`${n('ok')} correct, ${n('miss')} missed, ${n('wrong')} wrong, ${n('false')} false commands`}>
      {(['rest', 'pinch', 'left', 'right'] as Gesture[]).map((g, gi) => <div key={g}><span>{GESTURE_LABEL[g]}</span>{out.slice(gi * 12, gi * 12 + 12).map((o, i) => <i key={i} className={o.kind} title={o.word}>{o.mark}</i>)}</div>)}</div>
      <figcaption>48 made-up attempts, 12 per row, some weak or with a slipped band. {'✓'} right, {'○'} missed, {'×'} wrong command, ! fired while the hand was still.</figcaption></figure>
    <div className="stage-r">
      <Do>Drag the slider. Left, the band waits until it is very sure. Right, it acts on a hunch.</Do>
      <Slider label="Sensitivity" min={0} max={1} step={0.02} value={sens} onChange={setSens} show={`needs ${thr.toFixed(2)}`} />
      <p className="say"><b>{n('ok')} of 48</b><span>right</span></p>
      <Saw>{n('miss')} missed, {n('wrong')} wrong, {n('false')} fired by accident. {lo ? 'Cautious: almost no accidents, but many real pinches are ignored.' : hi ? 'Eager: few misses, but it starts clicking when you did nothing.' : 'A middle setting: a few of each.'}</Saw>
      <Means>No setting removes every mistake. Designers choose which mistake hurts less: a click you have to repeat, or one you never meant.</Means>
      <button className="ghost" onClick={() => store.getState().setDecoder({ threshold: thr, margin, gate })}>Use this setting on the rest of the page</button>
    </div></div>
}
function Touch() {
  const [mask, setMask] = useState<boolean[]>(() => Array(8).fill(true)), [g, setG] = useState(0), G: Gesture[] = ['left', 'right', 'pinch']
  const thr = useS((s) => s.decoder.threshold)
  const t = useMemo(() => runTrial({ requestedGesture: G[g], seed: 41 }, { ...DEFAULT_DECODER, channelMask: mask }), [mask, g]) // eslint-disable-line
  const shown = useMemo(() => t.decision.features.map((v, i) => (mask[Math.floor(i / 4)] ? v : 0)), [t, mask])
  const v = verdict(t)
  const k = mask.filter(Boolean).length
  return <div className="stage"><div className="ring-pick"><Iris features={shown} label="Pattern from the contacts you kept" className="xl" />{mask.map((m, i) => { const a = (i / 8) * Math.PI * 2; return <button key={i} aria-pressed={m} style={{ left: `${50 - Math.sin(a) * 57}%`, top: `${50 - Math.cos(a) * 57}%` }} onClick={() => setMask((x) => { const y = [...x]; y[i] = !y[i]; return y.some(Boolean) ? y : x })}>S{i + 1}</button> })}</div>
    <div className="stage-r">
      <Do>Pick a gesture. Then click the sensor buttons S1 to S8 around the ring to switch sensors off, as if they lost touch with the skin.</Do>
      <Seg label="Gesture" items={['Swipe left', 'Swipe right', 'Pinch']} at={g} set={setG} />
      <Say t={t} />
      <Saw>With {k} of 8 sensors the {GESTURE_LABEL[G[g]].toLowerCase()} is {v.kind === 'ok' ? 'still recognised' : v.kind === 'miss' ? 'no longer recognised' : 'mistaken for another gesture'} (match {fmt(t.decision.scores[G[g]])}).</Saw>
      <Means>Some sensors sit right over the muscles a gesture uses and carry most of the information. Lose those and the band goes deaf. This is why it must fit snugly.</Means>
      <div className="row"><button className="ghost" onClick={() => setMask(Array.from({ length: 8 }, (_, i) => i === 2))}>Keep only S3</button><button className="ghost" onClick={() => setMask(Array(8).fill(true))}>All eight on</button></div>
      <details className="why"><summary>All scores</summary><Scores trial={t} threshold={thr} /></details></div></div>
}
const PAIRS: { n: string; p: Record<string, number | string>; m: string }[] = [
  { n: 'Shifted band', p: { placementAngle: 42 }, m: 'Same muscles, but now under different sensors. The pattern rotates, and the match to the remembered pinch falls.' },
  { n: 'Another gesture', p: { requestedGesture: 'left' }, m: 'A different gesture lights different sensors at different times. That difference is all the decoder has to go on.' },
  { n: 'Weaker', p: { intensity: 0.22 }, m: 'A lazy pinch makes a fainter signal. The shape may be right, but there is less of it above the noise.' },
  { n: 'Noisier', p: { noiseLevel: 4 }, m: 'Electrical noise from the room and the body blurs the pattern, and blurred patterns look more alike.' },
]
function Compare() {
  const [i, setI] = useState(0), [seed, setSeed] = useState(DEMO_SEED)
  const a = useMemo(() => runTrial({ requestedGesture: 'pinch', seed }, DEFAULT_DECODER), [seed]), b = useMemo(() => runTrial({ requestedGesture: 'pinch', seed, ...PAIRS[i].p }, DEFAULT_DECODER), [seed, i])
  return <div className="stage"><figure className="ex-fig"><div className="pair"><figure><figcaption>A: a normal pinch</figcaption><Iris features={a.decision.features} label="Trial A" /><Say t={a} /></figure><figure><figcaption>B: {PAIRS[i].n.toLowerCase()}</figcaption><Iris features={b.decision.features} label="Trial B" /><Say t={b} /></figure></div><figcaption>{RING}</figcaption></figure>
    <div className="stage-r">
      <Do>B starts as the same pinch as A. Choose the one thing that changes in B.</Do>
      <div className="vlist" role="group" aria-label="What changes in B">{PAIRS.map((p, k) => <button key={p.n} aria-pressed={i === k} onClick={() => setI(k)}>{p.n}</button>)}</div>
      <Saw>{explain(a, b)}</Saw>
      <Means>{PAIRS[i].m}</Means>
      <button className="ghost" onClick={() => setSeed((s) => s + 23)}>Try another pinch</button></div></div>
}
