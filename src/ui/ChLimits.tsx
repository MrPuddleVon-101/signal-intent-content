import { Chapter, Fig, Note, Part } from './paper'
import { Sup } from './lib'

const LAWS: [string, string, string][] = [
  ['Colorado', 'In force August 2024', 'Opt-in consent before collecting neural or biological data.'],
  ['California', 'In force January 2025', 'Neural data is sensitive personal information. Its definition covers the central or peripheral nervous system.'],
  ['Montana', 'In force October 2025', 'Neural data added to its genetic privacy law, express opt-in.'],
  ['Connecticut', 'In force July 2026', 'A similar neural data law.'],
]
const RISKS: [string, string][] = [
  ['It reads muscle, not mind.', 'The band measures signals your brain has already sent to your muscles. It does not read thoughts or brain waves.'],
  ['Not everyone is average.', 'Arm shape, skin, sweat and band position change the signal. A generic model can still miss for some people, which is why personalisation helps.'],
  ['Loose fit, weaker signal.', 'Contacts must touch skin. Try twisting and loosening the band in the lab above to see what happens.'],
  ['Data about your body.', 'Muscle signals and wrist motion are personal data. Meta says decoding runs on the device.'],
]
export function ChLimits() {
  return (
    <Chapter id="limits" n="07" kicker="Limits, privacy and the law" title="A sensor this close to your nerves raises new questions."
      plain={<>The band does not read your mind. It reads muscles. But signals from your body are personal, and some US states now treat data from the nervous system as sensitive, with extra consent rules.</>}>
      <Fig n={19} t="Four things to keep in mind." wide>
        <div className="who">{RISKS.map(([h, p]) => <div key={h}><b>{h}</b><p>{p}{h.startsWith('Data') && <Sup n={2} />}{h.startsWith('Not') && <Sup n={3} />}</p></div>)}</div>
      </Fig>
      <Part t="The law is catching up.">
        <p>Since 2024, several US states have passed laws that protect neural data, usually by requiring consent before it is collected and letting people delete it.<Sup n={19} /> California's definition covers the peripheral nervous system as well as the brain, which is why lawyers debate whether signals like EMG fall inside it.<Sup n={20} /></p>
      </Part>
      <Fig n={20} t="US states with neural data privacy laws." wide note="Summary of news and legal analysis. Not legal advice.">
        <div className="laws">{LAWS.map(([s, d, p]) => <div key={s}><b>{s}</b><span>{d}</span><p>{p}<Sup n={19} /></p></div>)}</div>
      </Fig>
      <Note>This page is an independent teaching project. Signals, decoder and 3D models here are synthetic and conceptual. Nothing on this page reads your real muscles.</Note>
    </Chapter>
  )
}
