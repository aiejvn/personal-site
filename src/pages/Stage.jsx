import { Hero, HeroText, Main, Page, Scene } from '../components/ui'

// Shared shell for a stage page: hero text + one floating platform with three proof chips.
export default function Stage({ track, sub, n, sign, kicker, title, claim, stats, chips, children }) {
  return (
    <Page track={track} sub={sub}>
      <Hero
        left={<HeroText kicker={kicker} title={title} claim={claim} stats={stats} />}
        scene={<Scene track={track} platforms={[{ n, title: sign, chips }]} />}
      />
      <Main>{children}</Main>
    </Page>
  )
}
