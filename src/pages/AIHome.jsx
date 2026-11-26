import { Main, Page, Hero, Rows, Scene, Section } from '../components/ui'
import { aiStages, experience, profile } from '../content'

const POS = [[-4.6, 0, 1.6], [-1.55, 0.55, 0.55], [1.5, 1.1, -0.5], [4.55, 1.65, -1.55]]

export default function AIHome() {
  const platforms = aiStages.map((s, i) => ({ n: s.n, title: s.title, to: s.to, position: POS[i], chips: [{ type: s.title.toUpperCase(), label: s.big, sub: s.unit, to: s.to }] }))
  return (
    <Page track="ai" sub="home">
      <Hero
        left={<>
          <div className="flex items-end gap-5">
            <figure className="m-0 flex h-[140px] w-28 shrink-0 flex-col items-center justify-center gap-1.5 border border-[#3A3A3A] bg-[#1A1A1A] text-muted">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
              <figcaption className="text-[10px] font-semibold tracking-widest">[YOUR PHOTO]</figcaption>
            </figure>
            <div className="flex flex-col gap-1.5">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-ai">AI · LLMs</p>
              <h1 className="m-0 font-display text-6xl uppercase leading-[0.9] md:text-[76px]">{profile.name}</h1>
              <span className="text-[15px] font-semibold text-soft">{profile.university} · {profile.program} · {profile.year}</span>
            </div>
          </div>
          <p className="m-0 max-w-[680px] text-[22px] leading-snug text-paper">I train, fine-tune and serve language models.</p>
          <div><a href={profile.resumePdf} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-paper underline decoration-ai underline-offset-[5px]">AI resume (PDF) ↓</a></div>
        </>}
        scene={<Scene track="ai" platforms={platforms} camera={[8, 10, 17]} fov={34} target={[0, 0.8, 0]} label="Four floating platforms: ML, training, fine-tuning and serving. Drag to look around; each opens its page." />}
      />
      <Main>
        <Section label="Stages"><Rows items={aiStages.map((s) => ({ n: s.n, title: s.title.toUpperCase() === 'ML' ? 'ML' : 'LLM ' + s.title, sub: s.line, to: s.to }))} /></Section>
        <Section label="Experience"><Rows items={experience.map((e) => ({ title: e.role, sub: e.org, right: e.when }))} /></Section>
      </Main>
    </Page>
  )
}
