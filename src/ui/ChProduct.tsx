import { Beat, Chapter, Facts, Fig, Note, Photo, Stat, Stats, Table, Term } from './paper'
import { Sup } from './lib'

const GEST: [string, string, string, string, number][] = [
  ['pinch', 'Pinch', 'Thumb touches the tip of the index finger.', 'Selects the card you are looking at.', 1],
  ['swipe', 'Thumb swipe', 'Thumb slides along the side of the index finger.', 'Scrolls to the next card.', 1],
  ['twist', 'Pinch and twist', 'Hold the pinch and turn the wrist, like a dial.', 'Turns the volume up or down.', 1],
  ['tap', 'Tap', 'A quick tap of the thumb on the finger.', 'Clicks, like a mouse button.', 5],
  ['write', 'Handwriting', 'Write letters with a fingertip on any surface.', 'Types a reply. Announced for later.', 1],
]
/** Each gesture as a card: the hand, then the effect in the lens. */
function Gestures() {
  return (
    <ol className="gest">{GEST.map(([k, n, hand, eff, s], i) => (
      <li key={k}>
        <p className="g-n"><span>{i + 1}</span>{n}</p>
        <div className={`g-scr g-${k}`} aria-hidden="true">
          {k === 'pinch' && <><i /><i className="on" /><i /></>}
          {k === 'swipe' && <div className="g-row"><i /><i /><i /><i /><i /></div>}
          {k === 'twist' && <><b className="g-vol"><em /></b><span className="g-lbl">volume</span></>}
          {k === 'tap' && <span className="g-btn">OK</span>}
          {k === 'write' && <span className="g-txt">on my way</span>}
        </div>
        <dl><div><dt>Your hand</dt><dd>{hand}</dd></div><div><dt>In the lens</dt><dd>{eff}<Sup n={s} /></dd></div></dl>
      </li>
    ))}</ol>
  )
}
export function ChProduct() {
  return (
    <Chapter id="product" n="02" kicker="The product" title="Two devices. One shows, one listens."
      plain={<>The glasses put a small screen inside the right lens. The band on your wrist is the mouse: pinch to click, swipe your thumb to scroll. Together they cost $799.</>}>
      <Stats>
        <Stat v="$799" l="glasses and band, US launch" s={1} />
        <Stat v="600×600" l="pixels in the right lens" s={7} />
        <Stat v="18" u="h" l="band battery" s={1} />
        <Stat v="69" u="g" l="glasses, about" s={7} />
      </Stats>
      <Beat n="2.1" t="The screen hides inside the lens.">
        <Facts items={[
          ['One eye', 'Full colour display in the right lens, off to the side.', 1],
          ['20°', 'field of view: about the width of your spread hand at arm\'s length.', 7],
          ['5,000 nits', 'of brightness, so it stays readable outdoors.', 7],
        ]} />
        <Fig n={3} t="What the wearer sees: a card floating in the right lens. The left lens has no display." note="Photograph: Meta press image.">
          <Photo src="./img/fig/hero.webp" alt="Meta Ray-Ban Display seen from the wearer's side, with a card shown in the right lens" pins={[[68, 49, 'Display, right lens'], [33, 48, 'No display on the left', 'l']]} />
        </Fig>
        <Facts items={[[<Term w="Waveguide">a thin sheet of glass that carries light sideways inside the lens and releases it toward your eye.</Term>, 'carries the image inside the lens. It is the hardest part to make.', 21]]} />
      </Beat>
      <Beat n="2.2" t="The band is sensors, a pod and a strap.">
        <Fig n={4} t="The inside of the band: contacts that touch the skin, and the pod that does the thinking." note="Photograph: Meta press image.">
          <Photo src="./img/fig/col_2.webp" alt="Meta Neural Band seen from below, showing the metal contacts on the inside" pins={[[50, 31, 'Pod: the compute module'], [41, 70, 'Contacts touch the skin', 'l'], [69, 21, 'Vectran textile strap']]} />
        </Fig>
        <Facts items={[
          ['On device', 'the gesture is decoded on the band itself.', 2],
          ['Buzz', 'haptic feedback confirms each gesture.', 5],
          ['3 sizes', 'because the contacts must sit snugly. A loose band hears less.', 5],
        ]} />
      </Beat>
      <Fig n={5} t="Specifications, side by side." note="As published by Meta, or measured by reviewers at launch.">
        <Table head={['', 'Meta Ray-Ban Display', 'Meta Neural Band']} rows={[
          ['Price', <>$799 with the band<Sup n={1} /></>, <>$199 to replace<Sup n={5} /></>],
          ['Battery', <>6 h, 30 h with case<Sup n={1} /></>, <>Up to 18 h<Sup n={1} /></>],
          ['Display or sensing', <>600 × 600, 90 Hz<Sup n={7} /></>, <>Surface EMG at the wrist<Sup n={5} /></>],
          ['Build', <>About 69 g, Transitions lenses<Sup n={7} /></>, <>Vectran, IPX7<Sup n={1} /></>],
          ['Size of the brain', 'Not published', <>Pod 25.9 × 35 × 14.3 mm<Sup n={5} /></>],
        ]} />
      </Fig>
      <Beat n="2.3" t="Five small moves run everything.">
        <Facts items={[['How to read it', 'each card shows what your hand does, and what you would see change in the lens.']]} />
        <Fig n={6} t="The five gestures, and what each one does on the glasses." note="Gestures as announced for the September 2025 launch. The small screens are our sketches of the effect, not Meta's interface.">
          <Gestures />
        </Fig>
        <Facts items={[['Why so small', 'each move uses the same muscles as a big one, so the band still feels it with your hand resting on your leg or in a pocket.', 2]]} />
      </Beat>
      <Note>Sold only after an in-store fitting, and the band only works with these glasses for now.<Sup n={2} /><Sup n={5} /></Note>
    </Chapter>
  )
}
