import { Receipts, Rows, Section } from '../components/ui'
import { experience } from '../content'
import Stage from './Stage'

function TrackPage({ track, sign, kicker, title, claim, stats }) {
  return (
    <Stage track={track} n="·" sign={sign} kicker={kicker} title={title} claim={claim} stats={stats}
      chips={[{ type: 'PROJECT', label: '[PROJECT 1]', to: '#projects' }, { type: 'PROJECT', label: '[PROJECT 2]', to: '#projects' }, { type: 'CODE', label: '[REPO]', to: '#receipts' }]}>
      <Section label="Projects" id="projects">
        <Rows items={[1, 2, 3].map((i) => ({ title: `[Project ${i}]`, sub: '[What it is, and what you built.]', right: '[RESULT]', accent: true }))} />
      </Section>
      <Section label="Experience"><Rows items={experience.map((e) => ({ title: e.role, sub: e.org, right: e.when }))} /></Section>
      <Section label="Receipts" id="receipts"><Receipts items={['GitHub', 'Resume (PDF)']} /></Section>
    </Stage>
  )
}

export const SWE = () => <TrackPage track="swe" sign="Software" kicker="SWE" title="Software engineering" claim="[One sentence on the software you build, and for whom.]" stats={[['[N]', 'projects shipped'], ['[N]', 'users / requests'], ['[STACK]', 'main stack']]} />
export const Hardware = () => <TrackPage track="hw" sign="Hardware" kicker="Hardware" title="Hardware + firmware" claim="[One sentence on the hardware and firmware you work on.]" stats={[['[N]', 'boards / devices'], ['[MCU]', 'main platform'], ['[LANG]', 'firmware language']]} />
