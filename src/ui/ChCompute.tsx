import { useS } from '../store'
import { CHANNELS } from '../model/generator'
import { GESTURES, GESTURE_LABEL } from '../model/types'
import { Bars, Beat, Chapter, Facts, Fig, Note, Stat, Stats, Term } from './paper'
import { Sup } from './lib'
import { Dock } from './Hero'
import { fmt, word } from './Figures'

const PHASE_C: Record<string, string> = { Ready: '#c5c9d2', Candidate: '#8fa4ff', Fired: '#2f5bff', Cooldown: '#0d0e11' }
/** The recipe, live, with the computational-thinking idea behind each step. */
function LivePipeline() {
  const trial = useS((s) => s.trial), idle = useS((s) => s.idle), thr = useS((s) => s.decoder.threshold)
  const t = trial ?? idle, d = t.decision, n = t.recording.samples[0].length, best = d.ranked[0]
  const steps: [string, string, string, string][] = [
    ['Record', 'Decomposition', `${CHANNELS} contacts × ${n.toLocaleString('en-US')} samples`, `${(CHANNELS * n).toLocaleString('en-US')}`],
    ['Clean', 'Decomposition', 'cut below 20 Hz', 'wobble out'],
    ['Measure', 'Abstraction', '4 windows × 8 contacts', `${d.features.length}`],
    ['Compare', 'Pattern recognition', `closest: ${GESTURE_LABEL[best]}`, fmt(d.scores[best])],
    ['Decide', 'Algorithm', `needs ${thr.toFixed(2)}, 3 steady checks`, d.event ? word(d.event) : 'nothing'],
  ]
  return (
    <div className="pipe">
      <ol>{steps.map(([a, ct, b, c], i) => <li key={a}><span className="p-ct">{ct}</span><b>{i + 1}. {a}</b><em>{c}</em><span className="p-d">{b}</span></li>)}</ol>
      <div className="phases" role="img" aria-label="How the decision state changed during the trial">{d.frames.map((f, i) => <i key={i} style={{ background: PHASE_C[f.phase] }} />)}</div>
      <div className="legend-row">{Object.entries(PHASE_C).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}<span className="lr-r">time →</span></div>
      <div className="p-foot"><Dock /><div className="scores-row">{GESTURES.map((g) => <span key={g} className={g === best ? 'on' : ''}><b>{fmt(d.scores[g])}</b>{GESTURE_LABEL[g]}</span>)}</div></div>
    </div>
  )
}
export function ChCompute() {
  return (
    <Chapter id="compute" n="04" kicker="Computational thinking" title="Five steps from a voltage to a click."
      plain={<>Record the signal, clean it, shrink it to a short summary, compare it with known gestures, and only click when sure. Meta's real system learned what gestures look like from thousands of people, so it works on you with no setup.</>}>
      <Beat n="4.1" t="Our model runs the whole recipe in front of you.">
        <Facts items={[
          ['Abstraction', 'thousands of numbers become 32: the energy at each of 8 contacts in each of 4 moments.'],
          ['Pattern', 'that summary is compared with what each gesture usually looks like.'],
          [<Term w="State machine">a rule book with a few states and clear rules for moving between them. It stops one pinch from firing twice.</Term>, 'fires only when the match is strong and steady.'],
        ]} />
        <Fig n={10} t="Press a gesture and watch each step turn your signal into a decision." note="Synthetic signals and a deliberately simple classifier, built for teaching. Not Meta's algorithm. The coloured strip shows the decision state over the 1.6 s trial.">
          <LivePipeline />
        </Fig>
      </Beat>
      <Beat n="4.2" t="The real thing learned from thousands of people.">
        <Facts items={[
          ['3 tasks', 'steering a cursor with the wrist, nine finger gestures, and handwriting with a fingertip.', 3],
          [<Term w="Neural networks">programs that learn patterns from examples instead of following hand-written rules.</Term>, 'an LSTM for gestures and wrist, a conformer for handwriting.', 3],
          ['No setup', 'one model works on people it has never seen.', 3],
        ]} />
        <Stats>
          <Stat v="0.88" u="/s" l="gestures recognised, median" s={3} />
          <Stat v="20.9" u="wpm" l="handwriting speed" s={3} />
          <Stat v=">90" u="%" l="accuracy on new people, offline" s={3} />
        </Stats>
      </Beat>
      <Beat n="4.3" t="Writing through the band is as fast as writing on a touch surface.">
        <Fig n={11} t="Handwriting speed, words per minute." note="Median closed-loop speed for sEMG handwriting, and the paper's own baseline of people writing with a finger on a touch surface (75 people).">
          <Bars label="Words per minute" max={25} unit=" wpm" rows={[['Band (sEMG)', 20.9, 'no surface needed'], ['Finger on a touch surface', 21, 'paper baseline']]} accent={[0]} />
        </Fig>
      </Beat>
      <Beat n="4.4" t="More people, fewer mistakes. A little of you, fewer still.">
        <Facts items={[
          ['162 to 6,627', 'people per task in the training data.', 3],
          ['Keeps falling', 'errors drop steadily as data and model size grow.', 3],
          ['16%', 'better handwriting after tuning on a few minutes of one person\'s data.', 3],
          ['~200,000', 'research participants behind the commercial band.', 1],
        ]} />
      </Beat>
      <Note>These are research results on the research band. Meta has not published accuracy for the consumer product, and our teaching model makes no accuracy claim.<Sup n={3} /></Note>
    </Chapter>
  )
}
