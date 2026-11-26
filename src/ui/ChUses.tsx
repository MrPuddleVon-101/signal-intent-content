import { Beat, Chapter, Facts, Fig, Note } from './paper'
import { Sup } from './lib'

const APPS: [string, string, string, string][] = [
  ['col_10', 'Live captions', 'Words appear as someone speaks to you. Also translation.', 'Nothing to press'],
  ['col_12', 'Meta AI with visuals', 'Answers and step-by-step help, shown not just spoken.', 'Thumb swipe through steps'],
  ['col_7', 'Walking directions', 'A map and the next turn. Beta in some cities.', 'Just glance'],
  ['col_11', 'Camera', 'Preview, zoom and share what you see.', 'Pinch to select'],
]
export function ChUses() {
  return (
    <Chapter id="uses" n="05" kicker="What it is for" title="Hands down. Eyes up."
      plain={<>A quick check costs a glance and a pinch, not a phone out of your pocket. Read a message while carrying shopping. Follow a map without staring at a screen.</>}>
      <Beat n="5.1" t="What the glasses do at launch.">
        <Fig n={12} t="Four everyday uses, seen through the lens." note="Photographs: Meta press images. Features as announced for September 2025.">
          <div className="apps">{APPS.map(([img, n, d, g]) => <div key={n}><img src={`./img/fig/${img}.webp`} alt={`${n}, seen through the glasses`} loading="lazy" /><b>{n}</b><p>{d}<Sup n={1} /></p><span>{g}</span></div>)}</div>
        </Fig>
        <Facts items={[['Also', 'messages from WhatsApp, Messenger and Instagram, video calls, and music with swipe and twist controls.', 1]]} />
      </Beat>
      <Beat n="5.2" t="The point is attention, not speed.">
        <Facts items={[
          ['Head up', 'a glance replaces taking out a phone.', 1],
          ['Pocket', 'works with your hand out of sight, because the band reads muscle, not a picture.', 2],
        ]} />
      </Beat>
      <Beat n="5.3" t="For some people it is access.">
        <Facts items={[
          ['Spinal cord injury', 'small muscle signals can remain even when visible movement is tiny.', 15],
          ['Tremor', 'the band reads intent at the muscle, not a steady fingertip on a target.', 1],
          ['Fewer fingers', 'it reads forearm muscles, not a camera looking for five fingers.', 1],
        ]} />
      </Beat>
      <Note>Stated aims and early research, not clinical results. The band is not a medical device.</Note>
    </Chapter>
  )
}
