import { Beat, Chapter, Facts, Fig, Note, Table, Term } from './paper'
import { Sup } from './lib'

const Y = <span className="y">Yes</span>, H = <span className="h">Partly</span>, N = <span className="n">No</span>
const TIME: [string, string, number][] = [
  ['2019', 'Facebook buys CTRL-labs, a start-up making a muscle-reading wristband. Reported price $500M to $1B.', 14],
  ['2021', 'Reality Labs shows its wrist EMG research publicly.', 1],
  ['2024', 'Orion, a prototype of true AR glasses, is controlled with a surface EMG band.', 1],
  ['Jul 2025', 'Nature publishes the science: one model that works on people it has never seen.', 3],
  ['Sep 2025', 'Meta Ray-Ban Display and Meta Neural Band go on sale in the US for $799.', 1],
  ['Jan 2026', 'Demand outruns stock. Launches in the UK, France, Italy and Canada are paused.', 8],
]
export function ChWhy() {
  return (
    <Chapter id="why" n="01" kicker="The problem" title="Glasses got a screen. They had no mouse."
      plain={<>Phones have touchscreens and laptops have keyboards. Glasses have neither. Meta's answer is a wristband that feels the muscles in your forearm, so a tiny finger move becomes a click.</>}>
      <Beat n="1.1" t="Every computer needs a way in.">
        <Facts items={[
          ['Screen', 'is the output. Keyboard, mouse and touchscreen are the input.'],
          ['On the go', 'keyboards, mice and touchscreens stop working well.', 3],
          ['Cameras', 'can watch your hands, but only while they are in view and well lit.', 2],
        ]} />
      </Beat>
      <Fig n={1} t="Each way of controlling glasses fails somewhere. EMG is the one that passes every test." note="Our summary of the trade-offs described by Meta and the Nature paper.">
        <Table head={['', 'Hands free', 'Works in a pocket or the dark', 'Silent', 'Tiny moves']} hot={4} rows={[
          ['Phone', N, Y, Y, Y], ['Touchpad on the frame', H, Y, Y, N], ['Voice', Y, Y, N, N], ['Camera hand tracking', Y, N, Y, H], ['EMG wristband', Y, Y, Y, Y],
        ]} />
      </Fig>
      <Beat n="1.2" t="The wrist is where the hand's wiring passes.">
        <Facts items={[
          ['Forearm', 'holds most of the muscles that bend your fingers. Tendons carry the pull through the wrist.', 18],
          ['Before', 'the band can feel a gesture even before the finger visibly moves.', 1],
          ['Watch', 'shaped, so it is socially easy to wear.', 3],
        ]} />
      </Beat>
      <Beat n="1.3" t="Seven years from a start-up to a product.">
        <Fig n={2} t="Meta's road to a muscle-reading mouse.">
          <ol className="tl">{TIME.map(([y, t, s]) => <li key={y}><span>{y}</span><p>{t}<Sup n={s} /></p></li>)}</ol>
        </Fig>
      </Beat>
      <Note>Not mind reading. The band measures muscles your brain has already decided to move, not thoughts. Brain-reading alternatives either need surgery or, like <Term w="EEG">electrodes on the scalp that pick up brain waves. Weak, noisy and slow to set up.</Term>, are noisy and slow.<Sup n={3} /></Note>
    </Chapter>
  )
}
