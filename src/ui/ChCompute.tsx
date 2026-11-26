import { useS } from '../store'
import { CHANNELS } from '../model/generator'
import { GESTURES, GESTURE_LABEL } from '../model/types'
import { Bars, Beat, Chapter, Facts, Fig, Note, Stat, Stats, Term } from './paper'
import { Sup } from './lib'
import { Dock } from './Hero'
import { fmt, verdict, word } from './Figures'

const PHASE_C: Record<string, string> = { Ready: '#c5c9d2', Candidate: '#8fa4ff', Fired: '#2f5bff', Cooldown: '#0d0e11' }
/** The recipe, live, with the computational-thinking idea behind each step and a plain sentence for the result. */
function LivePipeline() {
  const trial = useS((s) => s.trial), idle = useS((s) => s.idle), thr = useS((s) => s.decoder.threshold), done = useS((s) => s.eventDone), playing = useS((s) => s.playing)
  const t = trial ?? idle, d = t.decision, n = t.recording.samples[0].length, best = d.ranked[0], top = d.scores[best]
  const steps: [string, string, string, string, string][] = [
    ['Record', 'Decomposition', 'Each of 8 sensors measures the voltage on your skin, 1,000 times a second.', `${(CHANNELS * n).toLocaleString('en-US')}`, `numbers: ${CHANNELS} sensors × ${n.toLocaleString('en-US')}`],
    ['Clean', 'Decomposition', 'Throw away slow wobble caused by the arm moving.', '< 20 Hz', 'removed'],
    ['Measure', 'Abstraction', 'Keep only how hard each sensor fired, in 4 slices of time.', `${d.features.length}`, 'numbers left'],
    ['Compare', 'Pattern recognition', 'Which known gesture does this summary look most like?', GESTURE_LABEL[best], `match ${fmt(top)}`],
    ['Decide', 'Algorithm', `Click only if the best match beats ${thr.toFixed(2)} on 3 checks in a row.`, d.event ? word(d.event) : 'nothing', d.event ? 'sent to the glasses' : 'no command sent'],
  ]
  let out = 'Pick a move above. The five steps will run on it.'
  if (trial && playing && !done) out = 'Running the five steps...'
  else if (trial) {
    const want = trial.config.requestedGesture, asked = want === 'rest' ? 'Rest (hand still)' : GESTURE_LABEL[want], v = verdict(trial)
    out = v.kind === 'ok'
      ? (d.event ? `You asked for ${asked}. Closest match: ${GESTURE_LABEL[best]} at ${fmt(top)}, above the ${thr.toFixed(2)} bar, so the glasses receive "${word(d.event)}". Correct.` : `You asked for ${asked}. No gesture matched well enough, so nothing is sent. Correct: a still hand should do nothing.`)
      : v.kind === 'miss' ? `You asked for ${asked}, but the match stayed below ${thr.toFixed(2)}. Nothing is sent: a missed click.`
      : v.kind === 'false' ? `You asked for ${asked}, yet a command fired. A false click.`
      : `You asked for ${asked}, but it heard ${GESTURE_LABEL[best]}. The wrong command.`
  }
  return (
    <div className="pipe">
      <div className="p-try"><p className="p-q"><span>Start here</span>Pick a move to simulate</p><Dock /><p className="p-hint">We generate 1.6 seconds of made-up wrist signal for that move. Rest means the hand stays still.</p></div>
      <ol>{steps.map(([a, ct, q, v, sub], i) => <li key={a}><span className="p-ct">{ct}</span><b>{i + 1}. {a}</b><span className="p-d">{q}</span><em>{v}</em><span className="p-sub">{sub}</span></li>)}</ol>
      <p className={`p-out ${trial && done ? verdict(trial).kind : ''}`} aria-live="polite">{out}</p>
      <div className="p-foot">
        <div><p className="p-k">Match with each known gesture, 1.00 is perfect</p><div className="scores-row">{GESTURES.map((g) => <span key={g} className={g === best ? 'on' : ''}><b>{fmt(d.scores[g])}</b>{GESTURE_LABEL[g]}</span>)}</div></div>
        <div className="p-ph"><p className="p-k">Decoder state over the 1.6 s</p><div className="phases" role="img" aria-label="How the decision state changed during the trial">{d.frames.map((f, i) => <i key={i} style={{ background: PHASE_C[f.phase] }} />)}</div>
          <div className="legend-row">{Object.entries(PHASE_C).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}</div></div>
      </div>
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
        <Fig n={10} t="Try it: pick a move, then read the five steps left to right." note="Synthetic signals and a deliberately simple classifier, built for teaching. Not Meta's algorithm.">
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
