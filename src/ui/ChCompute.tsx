import { useMemo, useState } from 'react'
import { useS } from '../store'
import { CHANNELS } from '../model/generator'
import { GESTURES, GESTURE_LABEL } from '../model/types'
import { Bars, Chapter, Fig, Note, Part, Stat, Stats, Term } from './paper'
import { Sup } from './lib'
import { Dock } from './Hero'
import { fmt, word } from './Figures'
import { Slider } from './Labs'

const PILLARS: [string, string, string][] = [
  ['Decomposition', 'Break one big problem into small ones.', '"Turn a pinch into a click" becomes: clean the signal, measure it, compare it, decide, act.'],
  ['Abstraction', 'Keep only what matters.', 'Thousands of raw numbers per second become 32: how much energy each of 8 contacts had in each of 4 moments.'],
  ['Pattern recognition', 'Spot what repeats.', 'Every pinch leaves a similar shape across the contacts. The decoder compares the new shape with remembered ones.'],
  ['Algorithms', 'Write exact steps a machine can follow.', 'Only fire if the best match is strong enough, clearly better than the runner-up, and steady for three checks in a row.'],
]
const PHASE_C: Record<string, string> = { Ready: '#c5c9d2', Candidate: '#8fa4ff', Fired: '#2f5bff', Cooldown: '#0d0e11' }
function LivePipeline() {
  const trial = useS((s) => s.trial), idle = useS((s) => s.idle), thr = useS((s) => s.decoder.threshold)
  const t = trial ?? idle, d = t.decision, n = t.recording.samples[0].length
  const best = d.ranked[0]
  const steps: [string, string, string][] = [
    ['1 Record', `${CHANNELS} contacts × ${n.toLocaleString('en-US')} samples`, `${(CHANNELS * n).toLocaleString('en-US')} numbers`],
    ['2 Clean', 'cut below 20 Hz', 'slow wobble removed'],
    ['3 Measure', '4 windows of 150 ms per contact', `${d.features.length} numbers`],
    ['4 Compare', `closest: ${GESTURE_LABEL[best]}`, `match ${fmt(d.scores[best])}`],
    ['5 Decide', `needs ${thr.toFixed(2)}, steady 3 checks`, d.event ? `sends ${word(d.event)}` : 'sends nothing'],
  ]
  return (
    <div className="pipe">
      <ol>{steps.map(([a, b, c]) => <li key={a}><b>{a}</b><span>{b}</span><em>{c}</em></li>)}</ol>
      <div className="phases" role="img" aria-label="How the decision state changed over the trial">{d.frames.map((f, i) => <i key={i} style={{ background: PHASE_C[f.phase] }} title={`${f.t.toFixed(2)} s ${f.phase}`} />)}</div>
      <div className="legend-row">{Object.entries(PHASE_C).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}</div>
      <div className="row"><Dock /><span className="tiny">{trial ? `Last: you asked for ${GESTURE_LABEL[t.config.requestedGesture].toLowerCase()}.` : 'Showing a resting trial. Try a gesture.'}</span></div>
      <div className="scores-row">{GESTURES.map((g) => <span key={g} className={g === best ? 'on' : ''}><b>{fmt(d.scores[g])}</b>{GESTURE_LABEL[g]}</span>)}</div>
    </div>
  )
}
/** Error falls as a power law with more people. Shape only. */
function Scaling() {
  const [n, setN] = useState(3.2)
  const N = Math.round(Math.pow(10, n)), W = 560, H = 190
  const err = (x: number) => 0.06 + 0.9 / Math.pow(x, 0.38)
  const X = (lg: number) => (lg / 4) * W, Y = (e: number) => H - 10 - (e / 1) * (H - 30)
  let d = ''; for (let i = 0; i <= 120; i++) { const lg = (i / 120) * 4; d += `${i ? 'L' : 'M'}${X(lg).toFixed(1)} ${Y(err(Math.pow(10, lg))).toFixed(1)}` }
  return (
    <div className="scal">
      <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label={`Illustrative curve: error keeps falling as training people increase. Marker at ${N} people.`}>
        <path d={d} className="sc-line" />
        {[[162, 'wrist model, 162 people'], [6627, 'handwriting, 6,627 people']].map(([v, l]) => <g key={l as string}><line x1={X(Math.log10(v as number))} x2={X(Math.log10(v as number))} y1={14} y2={H - 10} className="sc-mark" /><text x={X(Math.log10(v as number)) - 4} y={26} textAnchor="end">{l as string}</text></g>)}
        <circle cx={X(n)} cy={Y(err(N))} r="7" className="sc-dot" />
        {[1, 10, 100, 1000, 10000].map((v) => <text key={v} x={X(Math.log10(v))} y={H + 18}>{v.toLocaleString('en-US')}</text>)}
        <text x={W} y={H - 16} textAnchor="end" className="sc-ax">people in training data, log scale</text><text x="4" y={H / 2} className="sc-ax">error</text>
      </svg>
      <Slider label="Train on" min={0} max={4} step={0.05} value={n} onChange={setN} show={`${N.toLocaleString('en-US')} people`} />
    </div>
  )
}
export function ChCompute() {
  return (
    <Chapter id="compute" n="04" kicker="Computational thinking" title="Turning a voltage into a click is a recipe with five steps."
      plain={<>The band records thousands of numbers a second. Software cleans them, squeezes them into a short summary, compares that summary with what a pinch usually looks like, and only then clicks. Meta's real version learned what gestures look like from thousands of people, so it works on you without training.</>}>
      <Fig n={8} t="The four ideas of computational thinking, applied to this band." wide>
        <div className="pillars">{PILLARS.map(([h, a, b], i) => <div key={h}><span>{i + 1}</span><b>{h}</b><em>{a}</em><p>{b}</p></div>)}</div>
      </Fig>
      <Part t="Our teaching model runs the whole recipe in your browser.">
        <p>Everything below is live. Press a gesture and a synthetic recording is made, cleaned with a 20 Hz high-pass filter, cut into four 150 ms windows, measured as <Term w="RMS energy">root mean square: a standard way to measure how strong a wiggly signal is over a short window.</Term>, compared against four remembered patterns, and then passed through a small <Term w="state machine">a rule book with a few states (Ready, Candidate, Fired, Cooldown) and clear rules for moving between them. It stops one pinch from firing twice.</Term>. The decoder only ever sees the numbers, never the name of the gesture you pressed.</p>
      </Part>
      <Fig n={9} t="Our five steps with the numbers from your last gesture, and the decision state over time." note="Synthetic signals and a deliberately simple classifier, built for teaching. Not Meta's algorithm." wide><LivePipeline /></Fig>
      <Part t="The real thing learned from thousands of people.">
        <p>Meta's research team recorded people doing three tasks: steering a cursor by bending the wrist, making nine different finger gestures, and writing letters with a fingertip on a table or on their leg.<Sup n={3} /> They trained <Term w="neural networks">programs that learn patterns from examples instead of following hand-written rules.</Term> on these recordings: a recurrent network (<Term w="LSTM">long short-term memory: a network that remembers what came a moment ago, good for signals that unfold in time.</Term>) for the wrist and gestures, and a <Term w="conformer">a network that mixes attention, which looks across a whole stretch of signal at once, with convolution, which looks at local detail. Used here for handwriting.</Term> for handwriting.<Sup n={3} /></p>
        <p>The key result is generalisation: a single model that works on people it has never seen, out of the box, with no calibration.<Sup n={3} /> Earlier EMG systems worked poorly when the person, the posture or the session changed.<Sup n={3} /></p>
      </Part>
      <Stats>
        <Stat v="0.88" u="per s" l="gestures recognised, closed loop, median" s={3} />
        <Stat v="0.66" u="per s" l="targets hit with wrist steering" s={3} />
        <Stat v="20.9" u="wpm" l="handwriting speed" s={3} />
        <Stat v=">90" u="%" l="accuracy on new people, offline" s={3} />
      </Stats>
      <Fig n={10} t="Handwriting through the band is about as fast as writing with a finger on a touch surface." note="Median closed-loop speed for sEMG handwriting, and the paper's pen-less baseline on a touch surface (75 people)." wide>
        <Bars label="Words per minute" max={25} unit=" wpm" rows={[['sEMG handwriting', 20.9, 'no surface needed'], ['Finger on a touch surface', 21, 'paper baseline']]} accent={[0]} />
      </Fig>
      <Part t="More people, fewer mistakes, and no sign of a ceiling yet.">
        <p>The paper shows that error drops steadily as the training set grows from a handful of people to thousands, and as the model grows. This follows a <Term w="power law">a curve that falls fast at first, then slower and slower, but keeps falling. Doubling the data always helps a little.</Term>.<Sup n={3} /> The commercial band was trained with data from nearly 200,000 research participants.<Sup n={1} /></p>
      </Part>
      <Fig n={11} t="Why scale matters: drag to add training people." note="Shape only. The curve illustrates the power-law trend the paper reports; its values are not the paper's numbers." wide><Scaling /></Fig>
      <Part t="A little of your own data makes it yours.">
        <p>When the handwriting model was fine-tuned with a few minutes of one person's own data, its errors for that person fell by up to 16%.<Sup n={3} /> In our teaching model you can try the same idea in the next lab: twist the band, then teach it the new position.</p>
      </Part>
      <Fig n={12} t="Personalisation: same model, plus up to 20 minutes of your data." note="Relative handwriting error, generic model set to 100." wide>
        <Bars label="Relative error" max={100} rows={[['Generic model', 100], ['Personalised', 84, 'up to 16% fewer errors']]} accent={[1]} />
      </Fig>
      <Note>Accuracy figures here are research results on the research band. Meta has not published accuracy for the consumer product, and our teaching model makes no accuracy claim.</Note>
    </Chapter>
  )
}
