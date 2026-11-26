import { Chapter, Fig, Note, Part, Stat, Stats, Term } from './paper'
import { Sup } from './lib'

const GLASSES: [string, string, number][] = [['Price', '$799 with the band, US', 1], ['On sale', '30 September 2025', 1], ['Display', 'Full colour, right lens only', 1], ['Pixels', '600 by 600', 7], ['Field of view', '20 degrees', 7], ['Brightness', 'Up to 5,000 nits', 7], ['Refresh', '90 Hz', 7], ['Weight', 'About 69 g', 7], ['Battery', '6 h mixed use, 30 h with the case', 1], ['Lenses', 'Transitions', 1]]
const BAND: [string, string, number][] = [['Price alone', '$199 replacement', 5], ['Battery', 'Up to 18 h', 1], ['Water', 'IPX7', 1], ['Strap', 'Vectran, the fibre on Mars rover crash pads', 1], ['Sizes', 'Three', 5], ['Pod', '25.9 by 35 by 14.3 mm', 5], ['Feedback', 'Haptic, it buzzes to confirm', 5], ['Decoding', 'Processed on the device', 2]]
const GEST: { g: string; does: string; how: string; s: number }[] = [
  { g: 'Pinch', does: 'Select, open, play', how: 'Tap thumb and index finger together.', s: 1 },
  { g: 'Thumb swipe', does: 'Scroll, next track, next step', how: 'Slide your thumb along the side of your curled index finger.', s: 1 },
  { g: 'Pinch and twist', does: 'Volume, zoom', how: 'Hold a pinch and roll your wrist like a dial.', s: 1 },
  { g: 'Tap', does: 'Click', how: 'A light tap of a finger.', s: 5 },
  { g: 'Handwriting', does: 'Type a message', how: 'Write letters with your finger on any surface. Announced for later.', s: 1 },
]
const ICON: Record<string, string> = {
  Pinch: 'M18 44c4-10 10-16 18-18M30 46c2-9 9-15 18-16M36 26l12 4',
  'Thumb swipe': 'M14 40h28M34 32l8 8-8 8M20 26c6-6 14-6 20 0',
  'Pinch and twist': 'M32 14a18 18 0 1 1-17 12M15 14v12h12',
  Tap: 'M32 16v22M24 46h16M32 38l-6 8M32 38l6 8',
  Handwriting: 'M12 44c6-12 10 4 16-8s8 10 14-2 6 6 10 2',
}
export function ChProduct() {
  return (
    <Chapter id="product" n="02" kicker="The product" title="Two devices. One sees for you, the other listens to your hand."
      plain={<>The glasses put a small screen in the corner of your right eye. The band on your wrist is the mouse. You pinch to click and swipe your thumb to scroll. Together they cost $799.</>}>
      <Stats>
        <Stat v="$799" l="glasses and band together, US launch" s={1} />
        <Stat v="5,000" u="nits" l="peak display brightness, enough for daylight" s={7} />
        <Stat v="18" u="h" l="band battery life" s={1} />
        <Stat v="~69" u="g" l="weight of the glasses" s={7} />
      </Stats>
      <Fig n={3} t="What is in the box, in numbers." wide note="Specifications as published by Meta or measured by reviewers at launch.">
        <div className="specs">
          <div><h4>Meta Ray-Ban Display</h4><dl>{GLASSES.map(([k, v, s]) => <div key={k}><dt>{k}</dt><dd>{v}<Sup n={s} /></dd></div>)}</dl></div>
          <div><h4>Meta Neural Band</h4><dl>{BAND.map(([k, v, s]) => <div key={k}><dt>{k}</dt><dd>{v}<Sup n={s} /></dd></div>)}</dl></div>
        </div>
      </Fig>
      <Part t="The screen is not in front of you. It floats off to the side.">
        <p>The display sits in the right lens, slightly off-centre, so it never blocks the street. It is meant for short looks: a message, the next turn, a caption, then it goes away.<Sup n={1} /> Light from a tiny projector travels inside the lens through a <Term w="waveguide">a thin piece of glass that traps light and carries it sideways, then releases it toward your eye. It lets a screen sit inside a normal-looking lens.</Term>, which is also the hardest part to manufacture.<Sup n={21} /></p>
        <p>Brightness matters outdoors. 5,000 <Term w="nits">a unit of brightness: how much light a screen gives off. More nits, easier to read in sun.</Term> is what lets the image survive sunlight.<Sup n={7} /> Twenty degrees is about the width of your spread hand held at arm's length: big enough for a message, small enough to ignore.</p>
      </Part>
      <Part t="The band is a ring of sensors, a small computer and a battery.">
        <p>Inside the strap, metal contacts press gently against your skin. They pick up tiny voltages from the muscles underneath. The pod on top holds the electronics that turn those voltages into a gesture, a battery for up to 18 hours, and a buzzer that taps back so you know a gesture landed.<Sup n={1} /><Sup n={5} /> The decoding happens on the device, not in the cloud.<Sup n={2} /></p>
        <p>The consumer band's exact sensor layout is not public. The research version described in Nature used 48 gold-plated electrodes wired as 16 pairs, sampled 2,000 times a second, with no gel and no skin preparation.<Sup n={3} /> The 3D band you see on this page is our own conceptual model.</p>
      </Part>
      <Fig n={4} t="The gestures, and what each one does on the glasses." wide note="Pinch, swipe and pinch-and-twist shipped at launch. Handwriting was announced as coming later.">
        <div className="gestures">{GEST.map((x) => <div key={x.g} className="gest"><svg viewBox="0 0 64 64" aria-hidden="true"><path d={ICON[x.g]} /></svg><b>{x.g}</b><span className="does">{x.does}</span><p>{x.how}<Sup n={x.s} /></p></div>)}</div>
      </Fig>
      <Note>The band only works with these glasses for now, and it is sold only after an in-store fitting.<Sup n={2} /><Sup n={5} /> Three sizes exist because the contacts must sit snugly: a loose band hears less.</Note>
    </Chapter>
  )
}
