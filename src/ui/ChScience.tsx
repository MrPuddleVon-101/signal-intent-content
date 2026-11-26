import { useMemo, useState } from 'react'
import { Chapter, Fig, Note, Part, Stat, Stats, Term } from './paper'
import { Sup } from './lib'
import { Slider } from './Labs'

/** Forearm schematic: muscle bellies in the forearm, tendons crossing the wrist, the band over the tendons. */
function Anatomy() {
  const [hl, setHl] = useState<'flex' | 'ext' | null>(null)
  return (
    <div className="anat">
      <svg viewBox="0 0 640 260" role="img" aria-label="Schematic of the forearm: finger muscles in the forearm, tendons running through the wrist to the fingers, and the band sitting over the tendons at the wrist.">
        <path className="skin" d="M10 70 C140 52 300 60 400 86 L470 96 C520 92 560 80 600 74 L630 86 L600 112 L630 132 L600 150 L628 172 L596 182 C560 178 520 170 470 166 L400 176 C300 204 140 212 10 194 Z" />
        <g className={`mus flex ${hl === 'flex' ? 'on' : ''}`}><path d="M40 150 C120 172 230 168 330 150 C300 136 160 130 40 150Z" /><path className="ten" d="M330 150 L470 150 L600 160 M330 146 L470 142 L604 140 M330 154 L470 158 L600 176" /></g>
        <g className={`mus ext ${hl === 'ext' ? 'on' : ''}`}><path d="M40 106 C120 86 230 90 330 108 C300 124 160 128 40 106Z" /><path className="ten" d="M330 108 L470 110 L610 100 M330 112 L470 118 L612 120" /></g>
        <rect className="bandr" x="400" y="76" width="44" height="110" rx="10" />
        {[92, 112, 132, 152, 172].map((y) => <circle key={y} className="el" cx="422" cy={y} r="4" />)}
        <text x="36" y="40">forearm: the muscles live here</text><text x="400" y="34">wrist: the band</text><text x="520" y="230">fingers: only tendons</text>
      </svg>
      <div className="seg"><button aria-pressed={hl === 'flex'} onClick={() => setHl(hl === 'flex' ? null : 'flex')}>Show the benders</button><button aria-pressed={hl === 'ext'} onClick={() => setHl(hl === 'ext' ? null : 'ext')}>Show the straighteners</button></div>
    </div>
  )
}

const SR = 1000, N = 1000
function rnd(seed: number) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647 - 0.5 } }
/** One second of a teaching recording: muscle burst + slow movement drift + mains hum. */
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
/** First-order high-pass applied twice (12 dB per octave), and an optional 60 Hz notch. */
function filter(x: Float32Array, fc: number, notch: boolean) {
  const y = new Float32Array(x.length), dt = 1 / SR, rc = 1 / (2 * Math.PI * fc), k = rc / (rc + dt)
  const hp = (s: Float32Array) => { const o = new Float32Array(s.length); for (let i = 1; i < s.length; i++) o[i] = k * (o[i - 1] + s[i] - s[i - 1]); return o }
  let z = hp(hp(x))
  if (notch) { const w = (2 * Math.PI * 60) / SR, r = 0.96, c = 2 * Math.cos(w), o = new Float32Array(z.length); for (let i = 2; i < z.length; i++) o[i] = z[i] - c * z[i - 1] + z[i - 2] + c * r * o[i - 1] - r * r * o[i - 2]; z = o }
  y.set(z); return y
}
const path = (s: Float32Array, w: number, h: number, g: number) => { let d = ''; for (let i = 0; i < s.length; i += 2) d += `${i ? 'L' : 'M'}${((i / (s.length - 1)) * w).toFixed(1)} ${(h / 2 - s[i] * g).toFixed(1)}`; return d }
/** Spectrum model: EMG energy 20 to 500 Hz peaking 50 to 150 Hz; drift below 20 Hz; hum at 60 Hz. */
function Spectrum({ fc, notch }: { fc: number; notch: boolean }) {
  const W = 560, H = 150, fx = (f: number) => (Math.log10(f) / Math.log10(500)) * W
  const gain = (f: number) => { const x = f / fc; return (x * x) / (1 + x * x) * (notch ? 1 - Math.exp(-(((f - 60) / 2.2) ** 2)) : 1) }
  const emg = (f: number) => Math.exp(-(((Math.log(f) - Math.log(90)) / 0.75) ** 2)), drift = (f: number) => 1.15 * Math.exp(-f / 4)
  let a = '', b = '', kept = 0, tot = 0
  for (let i = 0; i <= 140; i++) { const f = Math.pow(500, i / 140), e = emg(f), d = drift(f); tot += e; kept += e * gain(f); a += `${i ? 'L' : 'M'}${fx(f).toFixed(1)} ${(H - e * 120).toFixed(1)}`; b += `${i ? 'L' : 'M'}${fx(f).toFixed(1)} ${(H - Math.min(1.3, d) * 110 * gain(f) - e * 0).toFixed(1)}` }
  const hum = 115 * (notch ? 0.04 : 1) * gain(60)
  return (
    <svg viewBox={`0 0 ${W} ${H + 26}`} className="spec" role="img" aria-label={`Frequency picture. The filter keeps about ${Math.round((kept / tot) * 100)} percent of the muscle energy.`}>
      <rect x="0" y="0" width={fx(fc)} height={H} className="cut" />
      <path d={a} className="sp-emg" /><path d={b} className="sp-drift" />
      <line x1={fx(60)} x2={fx(60)} y1={H} y2={H - hum} className="sp-hum" />
      <line x1={fx(50)} x2={fx(150)} y1={H + 6} y2={H + 6} className="sp-band" />
      {[1, 10, 20, 60, 100, 500].map((f) => <text key={f} x={fx(f)} y={H + 22}>{f} Hz</text>)}
      <text x={fx(fc) + 6} y="16" className="sp-k">keeps {Math.round((kept / tot) * 100)}% of muscle energy</text>
    </svg>
  )
}
function FilterFig() {
  const [fc, setFc] = useState(20), [notch, setNotch] = useState(false), [raw, setRaw] = useState(false)
  const R = useRecording()
  const mix = useMemo(() => R.emg.map((v, i) => v + R.drift[i] + R.hum[i]), [R])
  const out = useMemo(() => filter(mix, fc, notch), [mix, fc, notch])
  return (
    <div className="filt">
      <svg viewBox="0 0 560 150" role="img" aria-label="One second of a teaching recording before and after the filter.">
        <path d={path(mix, 560, 150, 38)} className="tr-raw" style={{ opacity: raw ? 1 : 0.25 }} />
        <path d={path(out, 560, 150, 38)} className="tr-out" />
        <text x="6" y="16">{raw ? 'grey: what the contacts pick up, blue: after the filter' : 'blue: after the filter'}</text>
      </svg>
      <Spectrum fc={fc} notch={notch} />
      <div className="row">
        <Slider label="High-pass cut" min={2} max={80} step={1} value={fc} onChange={setFc} show={`${fc} Hz`} />
        <div className="seg"><button aria-pressed={notch} onClick={() => setNotch(!notch)}>60 Hz notch</button><button aria-pressed={raw} onClick={() => setRaw(!raw)}>Show raw</button></div>
      </div>
    </div>
  )
}
/** Two contacts, one difference. Noise that reaches both cancels. */
function DiffFig() {
  const [sub, setSub] = useState(true)
  const W = 560, H = 70
  const s = useMemo(() => { const r = rnd(3), a = new Float32Array(400), b = new Float32Array(400); let x = 0, y = 0; for (let i = 0; i < 400; i++) { const t = i / 400, hum = 0.8 * Math.sin(2 * Math.PI * 9 * t), env = Math.exp(-(((t - 0.5) / 0.18) ** 2)); x = 0.5 * x + r(); y = 0.5 * y + r(); a[i] = hum + x * 1.4 * env; b[i] = hum + y * 1.4 * env * 0.6 } return { a, b, d: a.map((v, i) => v - b[i]) } }, [])
  return (
    <div className="diff">
      <svg viewBox={`0 0 ${W} ${H * 3}`} role="img" aria-label="Contact A, contact B, and their difference. Shared hum disappears in the difference.">
        <g><path d={path(s.a, W, H, 22)} className="tr-raw" /><text x="6" y="14">contact A</text></g>
        <g transform={`translate(0 ${H})`}><path d={path(s.b, W, H, 22)} className="tr-raw" /><text x="6" y="14">contact B, 2 cm away</text></g>
        <g transform={`translate(0 ${H * 2})`}><path d={path(sub ? s.d : s.a, W, H, 22)} className="tr-out" /><text x="6" y="14">{sub ? 'A minus B: the shared hum is gone, the local muscle signal stays' : 'A alone: hum and muscle mixed'}</text></g>
      </svg>
      <div className="seg"><button aria-pressed={sub} onClick={() => setSub(true)}>Subtract</button><button aria-pressed={!sub} onClick={() => setSub(false)}>One contact only</button></div>
    </div>
  )
}

export function ChScience() {
  return (
    <Chapter id="science" n="03" kicker="The science" title="Every move starts as electricity. The band listens to it at the wrist."
      plain={<>Your brain sends a tiny electrical message down a nerve. The muscle that receives it fires, and that firing leaks a small voltage through your skin. The band's contacts pick up that voltage. That is called surface electromyography, or sEMG.</>}>
      <Part t="Brain, nerve, muscle, tendon, finger.">
        <p>When you decide to pinch, your brain sends signals down nerves in your arm. Each nerve cell controls a bundle of muscle fibres. One nerve cell plus its fibres is a <Term w="motor unit">the basic unit of movement: one motor neuron and all the muscle fibres it controls. When it fires, all its fibres twitch together.</Term>. When a motor unit fires, its fibres twitch and release a small electrical spike called a <Term w="motor unit action potential">MUAP for short: the electrical spike produced when one motor unit fires. Surface EMG is the sum of many of these.</Term>.<Sup n={3} /></p>
        <p>Squeeze harder and two things happen: more motor units join in, and each one fires faster. The skin never hears one unit cleanly. It hears all of them added together, blurred by the tissue in between. That sum is the signal the band reads.<Sup n={3} /><Sup n={16} /></p>
      </Part>
      <Fig n={5} t="The finger muscles live in the forearm. Only their tendons reach the hand, and they all pass under the band." note="Schematic, not to scale. Tap a button to highlight a muscle group." wide><Anatomy /></Fig>
      <Stats>
        <Stat v="0 to 10" u="mV" l="size of the surface signal, peak to peak. A AA battery is 1,500 mV." s={16} />
        <Stat v="50 to 150" u="Hz" l="where most of its energy sits" s={16} />
        <Stat v="2.46" u="μV" l="noise floor of the research band" s={3} />
        <Stat v="2,000" u="per s" l="samples per channel on the research band" s={3} />
      </Stats>
      <Part t="The signal is tiny, and the world is loud.">
        <p>A muscle signal at the skin is at most a few thousandths of a volt.<Sup n={16} /> The wiring in every wall hums at 50 or 60 cycles per second. When the band shifts on your skin, it makes slow wobbles that can be bigger than the muscle signal itself. Engineers clean this up with a <Term w="high-pass filter">a filter that removes slow changes and keeps fast ones. Muscle signals are fast, movement wobble is slow.</Term>. The standard recommendation is to cut everything below about 20 Hz.<Sup n={17} /> That is exactly what our model on this page does.</p>
      </Part>
      <Fig n={6} t="Clean the signal yourself. Move the cut and watch what survives." note="Teaching recording made in your browser: a muscle burst, movement wobble and 60 Hz mains hum. The frequency picture below is a model of the shapes described by De Luca, not a measurement." wide><FilterFig /></Fig>
      <Part t="Two contacts are better than one.">
        <p>Each channel on the band is a pair of contacts. The electronics subtract one from the other. Hum from the room reaches both contacts almost equally, so it cancels. The muscle right under one contact is closer to it than to the other, so its signal survives.<Sup n={16} /> The research band used 16 such pairs, 2 cm apart, running along the arm.<Sup n={3} /></p>
      </Part>
      <Fig n={7} t="Subtract one contact from its neighbour and the shared noise disappears." wide><DiffFig /></Fig>
      <Part t="It is sensitive enough to hear single motor units.">
        <p>The Nature paper reports that the research band could pick out individual spikes from single motor units, the smallest unit of movement there is. That is why a gesture too small to see can still be detected.<Sup n={3} /> It is also why researchers are testing the band with people who have spinal cord injuries: some still produce clear muscle signals when they try to move a finger, even if the finger barely moves.<Sup n={15} /></p>
      </Part>
      <Note>Every person is different. Arm shape, skin, sweat and exactly where the band sits all change the signal. That is the hard part, and the next chapter is about how the software copes.<Sup n={3} /></Note>
    </Chapter>
  )
}
