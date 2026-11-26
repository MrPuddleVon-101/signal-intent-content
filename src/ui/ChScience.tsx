import { useMemo, useState } from 'react'
import { Beat, Chapter, Facts, Fig, Note, Stat, Stats, Term } from './paper'
import { Sup } from './lib'
import { Slider } from './Labs'

/** Gray's Anatomy plates of the forearm, with the band drawn where it sits. */
function Anatomy() {
  return (
    <div className="anat">
      <img src="./img/forearm.webp" alt="Gray's Anatomy: deep flexor muscles on the front of the forearm, and extensor muscles on the back, with their tendons running through the wrist into the fingers" loading="lazy" />
      <span className="a-band" style={{ top: '60%' }} />
      <span className="a-l" style={{ top: '22%' }}><b>Muscles</b> in the forearm do the pulling</span>
      <span className="a-l" style={{ top: '60%' }}><b>The band</b> sits over every tendon</span>
      <span className="a-l" style={{ top: '84%' }}><b>Fingers</b> have tendons, not big muscles</span>
    </div>
  )
}

const SR = 1000, N = 1000
function rnd(seed: number) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647 - 0.5 } }
/** One second of a teaching recording: muscle burst, slow movement wobble, mains hum. */
function useRecording() {
  return useMemo(() => {
    const r = rnd(9), emg = new Float32Array(N), drift = new Float32Array(N), hum = new Float32Array(N)
    let a = 0, b = 0
    for (let i = 0; i < N; i++) {
      const t = i / SR, env = Math.exp(-(((t - 0.55) / 0.16) ** 2))
      a = 0.6 * a + r(); b = 0.3 * b + a; emg[i] = (b - 0.4 * a) * 1.6 * (0.08 + env)
      drift[i] = 0.9 * Math.sin(2 * Math.PI * 1.3 * t + 0.4) + 0.5 * Math.sin(2 * Math.PI * 4.1 * t)
      hum[i] = 0.35 * Math.sin(2 * Math.PI * 60 * t)
    }
    return { emg, drift, hum }
  }, [])
}
/** Two first-order high-pass stages (12 dB per octave), optional 60 Hz notch. */
function filter(x: Float32Array, fc: number, notch: boolean) {
  const dt = 1 / SR, rc = 1 / (2 * Math.PI * fc), k = rc / (rc + dt)
  const hp = (s: Float32Array) => { const o = new Float32Array(s.length); for (let i = 1; i < s.length; i++) o[i] = k * (o[i - 1] + s[i] - s[i - 1]); return o }
  let z = hp(hp(x))
  if (notch) { const w = (2 * Math.PI * 60) / SR, r = 0.96, c = 2 * Math.cos(w), o = new Float32Array(z.length); for (let i = 2; i < z.length; i++) o[i] = z[i] - c * z[i - 1] + z[i - 2] + c * r * o[i - 1] - r * r * o[i - 2]; z = o }
  return z
}
const path = (s: Float32Array, w: number, h: number, g: number) => { let d = ''; for (let i = 0; i < s.length; i += 2) d += `${i ? 'L' : 'M'}${((i / (s.length - 1)) * w).toFixed(1)} ${(h / 2 - s[i] * g).toFixed(1)}`; return d }
function FilterFig() {
  const [fc, setFc] = useState(2), [notch, setNotch] = useState(false)
  const R = useRecording()
  const mix = useMemo(() => R.emg.map((v, i) => v + R.drift[i] + R.hum[i]), [R])
  const out = useMemo(() => filter(mix, fc, notch), [mix, fc, notch])
  const verdict = fc < 12 ? 'Movement wobble still swamps the muscle burst.' : fc > 45 ? 'Too far: you are now cutting into the muscle signal itself.' : notch ? 'Clean: wobble gone, hum gone, the burst stands out.' : 'Wobble gone. The fast ripple left is mains hum; try the notch.'
  return (
    <div className="filt">
      <svg viewBox="0 0 640 180" role="img" aria-label={`One second of a teaching recording after a ${fc} hertz high-pass filter. ${verdict}`}>
        <path d={path(out, 640, 180, 42)} className="tr-out" />
        <line x1={0.39 * 640} x2={0.71 * 640} y1={172} y2={172} className="burst" /><text x={0.55 * 640} y={168} textAnchor="middle">the muscle burst</text>
      </svg>
      <p className="verdict">{verdict}</p>
      <div className="ctrl"><Slider label="Cut everything slower than" min={2} max={80} step={1} value={fc} onChange={setFc} show={`${fc} Hz`} /><button className="tog" aria-pressed={notch} onClick={() => setNotch(!notch)}>{notch ? '60 Hz notch on' : 'Add a 60 Hz notch'}</button></div>
    </div>
  )
}
/** Two contacts, one difference. Noise that reaches both cancels. */
function DiffFig() {
  const [sub, setSub] = useState(false)
  const W = 640, H = 64
  const s = useMemo(() => { const r = rnd(3), a = new Float32Array(400), b = new Float32Array(400); let x = 0, y = 0; for (let i = 0; i < 400; i++) { const t = i / 400, hum = 0.8 * Math.sin(2 * Math.PI * 9 * t), env = Math.exp(-(((t - 0.5) / 0.18) ** 2)); x = 0.5 * x + r(); y = 0.5 * y + r(); a[i] = hum + x * 1.4 * env; b[i] = hum + y * 1.4 * env * 0.6 } return { a, b, d: a.map((v, i) => v - b[i]) } }, [])
  return (
    <div className="diff">
      <svg viewBox={`0 0 ${W} ${H * 3}`} role="img" aria-label="Contact A, contact B, and their difference. Shared hum disappears in the difference.">
        <path d={path(s.a, W, H, 20)} className="tr-raw" /><text x="0" y="12">Contact A</text>
        <g transform={`translate(0 ${H})`}><path d={path(s.b, W, H, 20)} className="tr-raw" /><text x="0" y="12">Contact B, 2 cm away</text></g>
        <g transform={`translate(0 ${H * 2})`}><path d={path(sub ? s.d : s.a, W, H, 20)} className="tr-out" /><text x="0" y="12">{sub ? 'A minus B: hum gone, muscle burst kept' : 'What one contact alone gives you'}</text></g>
      </svg>
      <button className="tog" aria-pressed={sub} onClick={() => setSub(!sub)}>{sub ? 'Subtracting' : 'Subtract B from A'}</button>
    </div>
  )
}

export function ChScience() {
  return (
    <Chapter id="science" n="03" kicker="The science" title="Every move starts as electricity."
      plain={<>Your brain sends a signal down a nerve. The muscle fires, and that firing leaks a tiny voltage through your skin. The band picks it up. That is surface electromyography: sEMG.</>}>
      <Beat n="3.1" t="Brain, nerve, muscle, tendon, finger.">
        <Facts items={[
          [<Term w="Motor unit">one nerve cell plus all the muscle fibres it controls. When it fires, they all twitch together.</Term>, 'is the smallest piece of movement.', 3],
          ['Spike', 'each time a motor unit fires it makes a tiny electrical spike.', 3],
          ['Harder', 'squeeze means more units fire, and fire faster. The skin hears the sum.', 16],
        ]} />
        <Fig n={7} t="The finger muscles live in the forearm. Only their tendons reach the hand, and all of them pass under the band." note="Gray's Anatomy (1918), plates 415 and 418, public domain. Band position drawn by us.">
          <Anatomy />
        </Fig>
      </Beat>
      <Beat n="3.2" t="The signal is tiny.">
        <Stats>
          <Stat v="≤10" u="mV" l="peak to peak at the skin. A AA battery is 1,500 mV." s={16} />
          <Stat v="50–150" u="Hz" l="where most of its energy sits" s={16} />
          <Stat v="2.46" u="μV" l="noise floor of the research band" s={3} />
        </Stats>
      </Beat>
      <Beat n="3.3" t="So the first job is cleaning it.">
        <Facts items={[
          ['Wobble', 'when the band shifts on your skin it makes slow waves bigger than the muscle signal.', 17],
          ['Hum', 'from mains wiring at 50 or 60 cycles a second.', 17],
          ['20 Hz', 'is the standard cut: remove everything slower than that.', 17],
        ]} />
        <Fig n={8} t="Drag the cut until the muscle burst stands out from the wobble." note="A one-second recording generated in your browser for teaching: a muscle burst plus movement wobble plus 60 Hz hum.">
          <FilterFig />
        </Fig>
      </Beat>
      <Beat n="3.4" t="Two contacts beat one.">
        <Facts items={[
          ['Pairs', 'each channel subtracts one contact from its neighbour.', 16],
          ['Cancels', 'noise from the room reaches both contacts equally, so it disappears.', 16],
          ['16 pairs', 'on the research band, 2 cm apart along the arm.', 3],
        ]} />
        <Fig n={9} t="Subtract one contact from the other and the shared noise vanishes." note="Teaching signals generated in your browser.">
          <DiffFig />
        </Fig>
      </Beat>
      <Beat n="3.5" t="Sensitive enough for a single motor unit.">
        <Facts items={[
          ['Single spikes', 'from individual motor units can be picked out by the research band.', 3],
          ['Access', 'some people with spinal cord injuries still make clear finger signals even when the finger barely moves.', 15],
        ]} />
      </Beat>
      <Note>Arm shape, skin, sweat and where the band sits all change the signal. Chapter 4 is about how software copes.<Sup n={3} /></Note>
    </Chapter>
  )
}
