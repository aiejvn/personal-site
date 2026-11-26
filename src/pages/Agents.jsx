import { useEffect, useState } from 'react'
import { Hero, HeroText, Main, Page, Prose, Section } from '../components/ui'
import { profile } from '../content'

const TRACKS = ['ai', 'swe', 'hardware']
const origin = typeof window !== 'undefined' ? window.location.origin : `https://${profile.domain}`

function CopyBox({ text }) {
  const [state, setState] = useState('Copy')
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('Copied'); setTimeout(() => setState('Copy'), 1600) }
    catch { setState('Select to copy') }
  }
  return (
    <div className="flex max-w-[900px] items-center gap-2.5 border border-[#3A3A3A] bg-[#111] py-2.5 pl-3.5 pr-2.5">
      <code className="flex-1 break-all font-mono text-[13px] leading-normal text-paper">{text}</code>
      <button type="button" onClick={copy} className="min-h-9 shrink-0 cursor-pointer border border-agent bg-transparent px-3 text-xs font-semibold text-agent">{state}</button>
    </div>
  )
}

function Endpoint({ method, path, children }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="bg-agent px-2 py-0.5 font-mono text-xs font-semibold text-ink">{method}</span>
        <span className="font-display text-[26px] tracking-wide">{path}</span>
      </div>
      <Prose>{children}</Prose>
    </>
  )
}

export default function Agents() {
  const [track, setTrack] = useState('ai')
  const [resume, setResume] = useState('')
  const [jd, setJd] = useState('')
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let live = true
    fetch(`/api/resume/${track}.txt`).then((r) => (r.ok ? r.text() : Promise.reject())).then((t) => live && setResume(t)).catch(() => live && setResume('Could not load the resume.'))
    return () => { live = false }
  }, [track])

  const run = async () => {
    if (!jd.trim()) return
    setBusy(true)
    try {
      const r = await fetch('/api/fit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ job_description: jd }) })
      if (!r.ok) throw new Error()
      setOut(JSON.stringify(await r.json(), null, 2))
    } catch {
      setOut('Request failed. Try again, or call the endpoint directly with the curl command above.')
    } finally { setBusy(false) }
  }

  return (
    <Page track="agents">
      <Hero left={<HeroText kicker="For agents" title="Two endpoints"
        claim="Fetch a resume as plain text, or check fit against a job description. Same data as the human pages, no styling. MCP tools are next."
        stats={[['GET', 'resume as text'], ['POST', 'check fit'], ['MCP', 'planned']]} />} />
      <Main>
        <Section label="Resume as text" id="get">
          <Endpoint method="GET" path="/api/resume/{track}.txt">Returns one resume as plain text. Tracks: <code>ai</code>, <code>swe</code>, <code>hardware</code>.</Endpoint>
          <div role="group" aria-label="Track" className="flex gap-1.5">
            {TRACKS.map((t) => (
              <button key={t} type="button" aria-pressed={t === track} onClick={() => setTrack(t)}
                className="min-h-10 cursor-pointer border bg-transparent px-3.5 font-mono text-[13px] font-semibold text-paper"
                style={{ borderColor: t === track ? '#7DD3FC' : '#3A3A3A' }}>{t}</button>
            ))}
          </div>
          <CopyBox text={`curl ${origin}/api/resume/${track}.txt`} />
          <pre className="m-0 max-w-[900px] whitespace-pre-wrap border-l-2 border-agent bg-[#111] p-[18px] font-mono text-[13.5px] leading-relaxed text-body">{resume}</pre>
        </Section>
        <Section label="Check fit" id="fit">
          <Endpoint method="POST" path="/api/fit">Send a job description; get back the best-fitting resume and each requirement matched to evidence, with gaps marked honestly.</Endpoint>
          <CopyBox text={`curl -X POST ${origin}/api/fit -H "Content-Type: application/json" -d '{"job_description": "..."}'`} />
          <div className="grid max-w-[900px] grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="jd" className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Try it · job_description</label>
              <textarea id="jd" rows={8} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste a job description…"
                className="resize-y border border-[#3A3A3A] bg-[#111] p-3 font-mono text-[13px] leading-normal text-paper" />
              <button type="button" onClick={run} disabled={busy} className="min-h-11 cursor-pointer self-start border-0 bg-agent px-[18px] text-sm font-semibold text-ink">{busy ? 'Sending…' : 'Send request'}</button>
            </div>
            <div aria-live="polite" className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Response</span>
              {out
                ? <pre className="m-0 min-h-[190px] whitespace-pre-wrap border-l-2 border-agent bg-[#111] p-3.5 font-mono text-[12.5px] leading-normal text-body">{out}</pre>
                : <div className="min-h-[190px] border border-dashed border-[#3A3A3A] p-3.5 font-mono text-[13px] text-[#6E6A62]">waiting for a request</div>}
              <span className="text-xs text-[#6E6A62]">Prototype: matching uses keyword rules. The real endpoint will run a model over the resumes and cite the lines it used.</span>
            </div>
          </div>
        </Section>
        <Section label="MCP" id="mcp">
          <Prose>Next: the same two endpoints as MCP tools, <code>get_resume(track)</code> and <code>check_fit(job_description)</code>, at <code>{origin}/mcp</code>. Claude users will add it under Customize › Connectors › Add custom connector; Claude Code users with:</Prose>
          <CopyBox text={`claude mcp add --transport http [your-name] ${origin}/mcp`} />
        </Section>
        <Section label="Discovery" id="find">
          <Prose className="text-[15px]">Agents can find these through <a className="text-paper underline decoration-agent underline-offset-4" href="/llms.txt">/llms.txt</a>, the link to <a className="text-paper underline decoration-agent underline-offset-4" href="/api/site.json">/api/site.json</a> in every page's header, and the schema.org Person data on every page. An MCP server card comes with the MCP server.</Prose>
        </Section>
      </Main>
    </Page>
  )
}
