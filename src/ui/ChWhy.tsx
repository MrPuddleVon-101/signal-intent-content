import { Chapter, Fig, Note, Part, Stat, Stats, Term } from './paper'
import { Sup } from './lib'

type Mark = 2 | 1 | 0
const METHODS: { n: string; d: string; m: Mark[] }[] = [
  { n: 'Phone in your pocket', d: 'Take it out, look down', m: [0, 2, 2, 1, 2] },
  { n: 'Touchpad on the frame', d: 'Reach up and tap your temple', m: [1, 2, 2, 0, 0] },
  { n: 'Voice', d: 'Say it out loud', m: [2, 2, 0, 0, 1] },
  { n: 'Camera hand tracking', d: 'Hands must stay in view', m: [2, 0, 1, 1, 1] },
  { n: 'Motion sensor watch', d: 'Feels big arm movements only', m: [2, 2, 2, 2, 0] },
  { n: 'EMG wristband', d: 'Reads the muscles at the wrist', m: [2, 2, 2, 2, 2] },
]
const CRIT = ['Hands free', 'Works out of view or in the dark', 'Silent and private', 'Socially easy', 'Tiny, precise moves']
const TIME: [string, string, string, number?][] = [
  ['2019', 'Facebook buys CTRL-labs', 'A New York start-up building a wristband that reads muscle signals. Reported price $500M to $1B, never officially disclosed.', 14],
  ['2021', 'Wrist EMG goes public', 'Reality Labs shows its research wristband and explains why it chose the wrist.', 1],
  ['2023', 'Ray-Ban Meta glasses', 'Camera, speakers and AI, but no screen, so little to point at.', 10],
  ['2024', 'Orion prototype', 'True AR glasses, controlled by a surface EMG band. Not for sale.', 1],
  ['Jul 2025', 'The science is published', 'Nature paper: one model that works on people it has never seen.', 3],
  ['Sep 2025', 'Display glasses and Neural Band', '$799 for both, US only, sold through in-store demos.', 1],
  ['Jan 2026', 'Too popular to ship abroad', 'Launches in the UK, France, Italy and Canada paused for lack of stock.', 8],
]
export function ChWhy() {
  return (
    <Chapter id="why" n="01" kicker="The problem" title="Glasses with a screen need a mouse. There is nowhere to put one."
      plain={<>A phone has a touchscreen. A laptop has a keyboard. Glasses that show you messages and maps have neither, and you cannot poke your own face all day. Meta's answer is a wristband that feels the muscles in your forearm, so a tiny finger move becomes a click.</>}>
      <Part t="Every computer is two halves: something you see, and something you touch.">
        <p>The screen is the output. The keyboard, mouse or touchscreen is the input. When the screen moved into a pair of glasses in 2025, the input had nowhere to go. A tiny touchpad on the side of the frame means lifting your hand to your head. Voice works, but everyone hears you. Cameras can watch your hands, but only while your hands are in front of the glasses and the light is good.<Sup n={2} /></p>
        <p>Researchers put it this way: keyboards, mice and touchscreens are limiting on the go, and camera or motion-based gesture systems only work when the movement can be seen.<Sup n={3} /> Brain implants are fast but need surgery. Headsets that read brain waves (<Term w="EEG">electroencephalography: electrodes on the scalp that pick up brain waves. The signal is weak and noisy and takes a while to set up.</Term>) are noisy and slow to put on.<Sup n={3} /></p>
      </Part>
      <Fig n={1} t="Six ways to control glasses, scored on what matters when you are walking down a street." note="Our summary of the trade-offs described by Meta and the Nature paper. Filled: yes. Half: partly. Empty: no." wide>
        <div className="matrix-fig" role="table" aria-label="Input methods compared">
          <div className="mf-row mf-h" role="row"><span role="columnheader">Method</span>{CRIT.map((c) => <span key={c} role="columnheader">{c}</span>)}</div>
          {METHODS.map((m) => <div key={m.n} className={`mf-row ${m.n.startsWith('EMG') ? 'win' : ''}`} role="row"><span role="rowheader"><b>{m.n}</b><em>{m.d}</em></span>{m.m.map((v, i) => <span key={i} role="cell" aria-label={['no', 'partly', 'yes'][v]}><i className={`dot d${v}`} /></span>)}</div>)}
        </div>
      </Fig>
      <Part t="The wrist is where the hand's wiring passes through.">
        <p>Most of the muscles that bend your fingers are not in your hand. They sit in your forearm and pull on long tendons that cross the wrist, like puppet strings.<Sup n={18} /> So a band at the wrist sits over the signals for almost every finger, without covering the hand itself. It also looks like a watch, which matters: people wear things that look normal.<Sup n={3} /></p>
        <p>Because the band feels the muscle, not the movement, it can catch a gesture that is almost invisible, even before your finger visibly moves.<Sup n={1} /> And because nothing needs to be seen, it works with your hand in your pocket or in the dark.<Sup n={2} /></p>
      </Part>
      <Stats>
        <Stat v="$500M" u="to $1B" l="reported price Facebook paid for CTRL-labs in 2019" s={14} />
        <Stat v="~200,000" l="research participants whose data trained the band" s={1} />
        <Stat v="0" l="calibration needed before first use" s={3} />
      </Stats>
      <Fig n={2} t="Seven years from buying a start-up to selling a product." wide>
        <ol className="timeline">{TIME.map(([y, h, d, s]) => <li key={y + h}><span className="ty">{y}</span><b>{h}</b><p>{d}{s ? <Sup n={s} /> : null}</p></li>)}</ol>
      </Fig>
      <Note>Not mind reading. The band does not read thoughts or brain waves. It measures electrical activity in muscles that your brain has already decided to move.<Sup n={2} /></Note>
    </Chapter>
  )
}
