import { Beat, Chapter, Facts, Fig, Note, Table } from './paper'
import { Sup } from './lib'

export function ChLimits() {
  return (
    <Chapter id="limits" n="07" kicker="Limits, privacy, law" title="A sensor this close to your nerves raises new questions."
      plain={<>The band reads muscles, not your mind. But signals from your body are personal, and some US states now treat nervous system data as sensitive.</>}>
      <Beat n="7.1" t="What to keep in mind.">
        <Facts items={[
          ['Muscle, not mind', 'it reads signals your brain has already sent to your muscles.', 2],
          ['Not everyone is average', 'a generic model can still miss for some arms. Personal tuning helps.', 3],
          ['Fit matters', 'a loose band hears less. Twist and loosen it in the lab above.'],
          ['Your data', 'muscle signals are personal. Meta says decoding runs on the device.', 2],
        ]} />
      </Beat>
      <Beat n="7.2" t="The law is catching up.">
        <Fig n={16} t="US states that protect neural data." note="Summary of news and legal analysis. Not legal advice.">
          <Table head={['State', 'In force', 'What it does']} rows={[
            ['Colorado', 'Aug 2024', <>Opt-in consent before collecting<Sup n={19} /></>],
            ['California', 'Jan 2025', <>Sensitive data. Covers the peripheral nervous system too<Sup n={20} /></>],
            ['Montana', 'Oct 2025', <>Express opt-in<Sup n={19} /></>],
            ['Connecticut', 'Jul 2026', <>A similar law<Sup n={19} /></>],
          ]} />
        </Fig>
        <Facts items={[['Open question', 'because California includes the peripheral nervous system, lawyers debate whether signals like EMG count.', 20]]} />
      </Beat>
      <Note>An independent teaching project. Signals, decoder and 3D models here are synthetic and conceptual. Nothing on this page reads your real muscles.</Note>
    </Chapter>
  )
}
