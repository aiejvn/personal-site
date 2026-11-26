import { Suspense, lazy } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ACCENTS, aiTabs, profile, tracks } from '../content'

const Scene3D = lazy(() => import('./Scene3D.jsx'))

export function Header({ track, sub }) {
  return (
    <header className="relative z-10 border-b border-line">
      <nav aria-label="Main" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 md:px-10">
        <div className="flex flex-wrap items-center gap-x-5">
          <Link to="/" className="mr-3 font-display text-[22px] tracking-wide text-paper no-underline">{profile.name}</Link>
          {tracks.map((t) => (
            <NavLink key={t.id} to={t.to} end aria-current={t.id === track ? 'page' : undefined}
              className="inline-flex min-h-14 items-center border-b-[3px] px-3 font-display text-xl uppercase tracking-wider no-underline"
              style={{ color: t.id === track ? '#EFE8D6' : '#8A8578', borderColor: t.id === track ? ACCENTS[t.id] : 'transparent' }}>
              {t.label}
            </NavLink>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1 text-[13px] font-semibold">
          <a className="inline-flex min-h-11 items-center px-2.5 text-[#C9C3B6] hover:text-(--acc)" href={profile.resumePdf}>Resume PDF ↓</a>
          <a className="inline-flex min-h-11 items-center px-2.5 text-[#C9C3B6] hover:text-(--acc)" href={profile.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <Link className="inline-flex min-h-11 items-center px-2.5 text-[#C9C3B6] hover:text-(--acc)" to="/agents" aria-current={track === 'agents' ? 'page' : undefined} style={track === 'agents' ? { color: ACCENTS.agents } : undefined}>For agents</Link>
        </div>
      </nav>
      {track === 'ai' && (
        <nav aria-label="AI sections" className="flex flex-wrap gap-1 border-t border-[#1E1E1E] px-4 md:px-7">
          {aiTabs.map((t) => (
            <Link key={t.id} to={t.to} aria-current={t.id === sub ? 'page' : undefined}
              className="inline-flex min-h-11 items-center px-3 text-[13px] font-semibold uppercase tracking-wider no-underline"
              style={{ color: t.id === sub ? ACCENTS.ai : '#8A8578' }}>{t.label}</Link>
          ))}
        </nav>
      )}
    </header>
  )
}

export function Page({ track, sub, children }) {
  return (
    <div className="min-h-screen bg-ink font-sans text-paper" style={{ '--acc': ACCENTS[track] }}>
      <Header track={track} sub={sub} />
      {children}
    </div>
  )
}

export function Hero({ left, scene }) {
  return (
    <div className="flex flex-wrap gap-6 px-6 pb-2 pt-10 md:px-10">
      <div className="fade-up relative z-[5] flex min-w-0 flex-[1_1_480px] flex-col justify-center gap-5">{left}</div>
      {scene && <div className="relative h-[420px] min-w-0 flex-[1_1_520px] md:h-[500px]">{scene}</div>}
    </div>
  )
}

export function HeroText({ kicker, title, claim, stats }) {
  return (
    <>
      <p className="m-0 text-xs font-semibold uppercase tracking-[0.14em] text-(--acc)">{kicker}</p>
      <h1 className="m-0 font-display text-6xl uppercase leading-[0.9] md:text-[88px]">{title}</h1>
      <p className="m-0 max-w-[680px] text-xl leading-relaxed text-paper">{claim}</p>
      <div className="mt-1 flex flex-wrap gap-x-5 gap-y-4">
        {stats.map(([big, unit], i) => (
          <div key={i} className={`flex flex-col gap-0.5 pr-5 ${i < stats.length - 1 ? 'border-r border-line' : ''}`}>
            <span className="font-display text-4xl leading-none">{big}</span>
            <span className="text-xs font-semibold text-muted">{unit}</span>
          </div>
        ))}
      </div>
    </>
  )
}

export function Scene({ track, ...props }) {
  const side = { ai: '#9C8E00', swe: '#9E1C56', hw: '#8F8A80' }[track]
  return (
    <div className="absolute inset-0" role="img" aria-label={props.label || '3D view of this stage. Drag to look around.'}>
      <Suspense fallback={null}>
        <Scene3D accent={ACCENTS[track]} side={side} {...props} />
      </Suspense>
      <p className="pointer-events-none absolute bottom-2 right-0 m-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5A5650]">Drag to look around</p>
    </div>
  )
}

export function Main({ children }) {
  return <main className="px-6 pb-16 md:px-10">{children}</main>
}

export function Section({ label, id, children }) {
  return (
    <section id={id} className="flex flex-wrap gap-x-12 gap-y-5 border-t border-line py-12 scroll-mt-4">
      <h2 className="m-0 flex-[0_0_220px] pt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</h2>
      <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-4">{children}</div>
    </section>
  )
}

export function Prose({ children, className = '' }) {
  return <p className={`m-0 max-w-[680px] text-[17px] leading-relaxed text-body ${className}`}>{children}</p>
}

export function Rows({ items }) {
  return (
    <div className="max-w-[860px]">
      {items.map((r, i) => {
        const inner = (
          <>
            {r.n && <span className="font-display text-[28px] text-[#5A5650]">{r.n}</span>}
            <span className="flex flex-col gap-1">
              <span className="font-display text-2xl leading-none tracking-wide group-hover:text-(--acc)">{r.title}</span>
              <span className="text-[15px] text-soft">{r.sub}</span>
            </span>
            <span className={r.to ? 'font-display text-2xl text-[#5A5650]' : 'text-sm text-muted'} style={r.accent ? { color: 'var(--acc)', fontFamily: 'var(--font-display)', fontSize: 20 } : undefined}>{r.right ?? (r.to ? '→' : '')}</span>
          </>
        )
        const cls = `group grid items-baseline gap-5 border-b border-line py-[18px] text-paper no-underline ${r.n ? 'grid-cols-[56px_minmax(0,1fr)_auto]' : 'grid-cols-[minmax(0,1fr)_auto]'}`
        return r.to ? <Link key={i} to={r.to} className={cls}>{inner}</Link> : <div key={i} className={cls}>{inner}</div>
      })}
    </div>
  )
}

export function Table({ cols, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full max-w-[820px] border-collapse text-[15px] text-body">
        <thead><tr>{cols.map((c) => <th key={c} scope="col" className="border-b border-[#3A3A3A] py-2.5 pr-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j} className="border-b border-line py-3.5 pr-3 align-top">{x}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}

export function Receipts({ items }) {
  return (
    <div className="flex flex-wrap gap-x-7 gap-y-2">
      {items.map((t) => (
        <a key={t} href="#" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-paper underline decoration-(--acc) underline-offset-[5px]">{t} ↗</a>
      ))}
    </div>
  )
}
