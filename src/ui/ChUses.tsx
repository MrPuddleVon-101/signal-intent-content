import { Chapter, Fig, Note, Part, Stat, Stats } from './paper'
import { Sup } from './lib'

const APPS: [string, string, string, string][] = [
  ['Messages', 'A text arrives in the corner of your eye.', 'Pinch to open, thumb swipe to scroll.', 'WhatsApp, Messenger, Instagram and phone texts, read privately.'],
  ['Meta AI with visuals', 'Ask a question, get a picture or steps.', 'Thumb swipe through each step of a how-to.', 'Answers are shown, not only spoken.'],
  ['Walking directions', 'A map and the next turn.', 'Just glance. No phone in hand.', 'Beta in select cities at launch.'],
  ['Live captions', 'Words appear as someone speaks to you.', 'Nothing to press. They just appear.', 'Also real-time translation in select languages.'],
  ['Camera viewfinder', 'See what your camera sees, then zoom.', 'Pinch to select and share.', 'Share photos and video from the display.'],
  ['Music', 'The current track on a small card.', 'Thumb swipe for next, pinch and twist for volume.', 'Works with your hand by your side.'],
  ['Video calls', 'The other person sees your view.', 'Pinch to select.', 'WhatsApp and Messenger.'],
]
const WHO: [string, string, number][] = [
  ['People who cannot make large movements', 'After spinal cord injury or stroke, tiny muscle signals can remain even when visible movement is small.', 1],
  ['People with tremor', 'The band reads intent at the muscle rather than needing a steady fingertip on a small target.', 1],
  ['People with fewer than five fingers', 'Gestures are read from forearm muscles, not from a camera looking for five fingers.', 1],
]
export function ChUses() {
  return (
    <Chapter id="uses" n="05" kicker="What it is for" title="A computer you use with your hands down and your eyes up."
      plain={<>You just used it. The screen in your glasses shows you something, and your hand answers without reaching for anything. Read a message while carrying shopping. Follow directions without staring at a phone. Read captions of what someone is saying to you.</>}>
      <Fig n={13} t="What the glasses can do at launch, and the gesture that drives each one." wide note="Features as announced by Meta for the September 2025 launch.">
        <div className="apps">{APPS.map(([n, w, g, x]) => <div key={n}><b>{n}</b><p>{w}</p><span className="g">{g}</span><em>{x}<Sup n={1} /></em></div>)}</div>
      </Fig>
      <Part t="The utility is attention, not speed.">
        <p>A phone demands your hands and your eyes. Each time you take it out, you stop looking at the world. The point of a display in your glasses plus a band on your wrist is that a quick check costs a glance and a pinch, and your head stays up.<Sup n={1} /> Because the band reads muscle, not a picture of your hand, it also works with your hand in a pocket or behind your back.<Sup n={2} /></p>
      </Part>
      <Stats>
        <Stat v="0" l="times you touch the glasses to use them" s={1} />
        <Stat v="1" l="small gesture per action" s={1} />
        <Stat v="18" u="h" l="band battery, a full day of use" s={1} />
      </Stats>
      <Part t="For some people, this is not a convenience. It is access.">
        <p>Meta and university labs are testing wrist EMG with people who cannot use a keyboard or touchscreen easily. At Carnegie Mellon, researchers work with people who have spinal cord injuries, some of whom can still produce clear finger muscle signals even when their fingers barely move.<Sup n={15} /> The University of Utah is evaluating the consumer band for people with different levels of hand mobility.</p>
      </Part>
      <Fig n={14} t="Who benefits most, according to Meta and its research partners." wide>
        <div className="who">{WHO.map(([h, p, s]) => <div key={h}><b>{h}</b><p>{p}<Sup n={s} /></p></div>)}</div>
      </Fig>
      <Note>These are stated aims and early research, not clinical results. The consumer band was not designed as a medical device.</Note>
    </Chapter>
  )
}
