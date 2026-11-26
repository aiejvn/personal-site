import { Prose, Receipts, Rows, Section, Table } from '../components/ui'
import { vllm } from '../content'
import Stage from './Stage'

export function AIML() {
  return (
    <Stage track="ai" sub="ml" n="01" sign="ML" kicker="01 · ML" title="Machine learning"
      claim="[One sentence on the ML work you are proudest of.]"
      stats={[['[N]', 'projects'], ['[RESULT]', '[headline metric]'], ['[FRAMEWORK]', 'main stack']]}
      chips={[{ type: 'PROJECT', label: '[PROJECT 1]', to: '#projects' }, { type: 'RESULT', label: '[RESULT]', to: '#projects' }, { type: 'CODE', label: '[REPO]', to: '#receipts' }]}>
      <Section label="Projects" id="projects">
        <Rows items={[1, 2, 3].map((i) => ({ title: `[Project ${i}]`, sub: '[What it does, and the method you used.]', right: '[RESULT]', accent: true }))} />
      </Section>
      <Section label="Receipts" id="receipts"><Receipts items={['Code', 'Write-up', 'Demo']} /></Section>
    </Stage>
  )
}

export function AITrain() {
  return (
    <Stage track="ai" sub="train" n="02" sign="Training" kicker="02 · LLM training" title="Trained from scratch"
      claim="[N] language models trained for [competition], scored on bits per byte."
      stats={[['[N]', 'models'], ['[X.XX]', 'best bits per byte'], ['#[X] / [N]', 'placement']]}
      chips={[{ type: 'MODELS', label: '[N]× NANOGPT', to: '#runs' }, { type: 'RESULT', label: '[X.XX] BPB', to: '#runs' }, { type: 'CODE', label: '[REPO]', to: '#receipts' }]}>
      <Section label="The competition" id="competition"><Prose>[Two sentences: what was scored, the budget everyone had, and what you set out to try.]</Prose></Section>
      <Section label="Runs" id="runs">
        <Table cols={['Run', 'Params', 'Tokens', 'BPB', 'What changed']} rows={[
          [<b key="b">[run] · best</b>, '[N]M', '[N]B', <b key="c">[X.XX]</b>, '[The change that won]'],
          ['[run]', '[N]M', '[N]B', '[X.XX]', '[What you changed]'],
          ['[run] · baseline', '[N]M', '[N]B', '[X.XX]', 'Starting point'],
        ]} />
      </Section>
      <Section label="Receipts" id="receipts"><Receipts items={['Write-up', 'Training repo', 'Run logs', 'Leaderboard']} /></Section>
    </Stage>
  )
}

export function AITune() {
  return (
    <Stage track="ai" sub="tune" n="03" sign="Fine-tuning" kicker="03 · LLM fine-tuning" title="Fine-tuned"
      claim="[Base model] fine-tuned for [task]."
      stats={[['[+X%]', 'on [eval]'], ['[LORA]', 'method'], ['[N]', 'examples']]}
      chips={[{ type: 'MODEL', label: '[BASE MODEL]', to: '#model' }, { type: 'EVAL', label: '[+X%]', to: '#compare' }, { type: 'RELEASE', label: '[MODEL CARD]', to: '#receipts' }]}>
      <Section label="The model" id="model">
        <div className="grid max-w-[820px] grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-6">
          {[['Base', '[BASE MODEL]', '[why this one]'], ['Method', '[LoRA / full]', '[rank, LR, epochs]'], ['Data', '[N] examples', '[source, cleaning]']].map(([k, v, d]) => (
            <div key={k} className="flex flex-col gap-1"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{k}</span><span className="font-display text-2xl">{v}</span><span className="text-sm text-soft">{d}</span></div>
          ))}
        </div>
      </Section>
      <Section label="Before / after" id="compare">
        <p className="m-0 font-mono text-[15px] text-soft">prompt: [a prompt that shows the task]</p>
        <div className="grid max-w-[900px] grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4">
          <div className="flex flex-col gap-2 border border-[#3A3A3A] p-[18px]"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Base</span><p className="m-0 font-mono text-[15px] leading-relaxed text-soft">[The base model's answer.]</p></div>
          <div className="flex flex-col gap-2 border border-ai p-[18px]"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-ai">Fine-tuned</span><p className="m-0 font-mono text-[15px] leading-relaxed text-paper">[Your model's answer.]</p></div>
        </div>
      </Section>
      <Section label="Receipts" id="receipts"><Receipts items={['Model card', 'Weights', 'Eval code']} /></Section>
    </Stage>
  )
}

const STEPS = ['Issue', 'Design', 'PR open', 'In review', 'Merged']
const COMP = ['API server', 'Scheduler', 'KV cache', 'Attention kernels', 'Sampler']

export function AIServe() {
  const st = STEPS.indexOf(vllm.status)
  return (
    <Stage track="ai" sub="serve" n="04" sign="Serving" kicker="04 · LLM serving" title="Serving"
      claim="Contributing to vLLM: [what the change does]. Plus [serving result]."
      stats={[['vLLM', 'open source'], ['[+X%]', 'throughput'], ['[N] ms', 'p50 latency']]}
      chips={[{ type: 'PULL REQUEST', label: 'VLLM', to: '#pr' }, { type: 'BENCHMARK', label: '[TOK/S]', to: '#bench' }, { type: 'WHERE', label: '[COMPONENT]', to: '#where' }]}>
      <Section label="vLLM contribution" id="pr">
        <p className="m-0 max-w-[760px] font-display text-[34px] leading-[1.05]">[What your change does, in one line]</p>
        <div className="grid max-w-[900px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
          {[['Problem', '[What was slow, wasteful or missing.]'], ['Change', '[What you changed, and why.]'], ['Who it helps', '[Which workloads get faster or cheaper.]']].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1.5"><span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{k}</span><span className="text-[15px] leading-relaxed text-body">{v}</span></div>
          ))}
        </div>
        <ol aria-label={`Status: ${vllm.status}`} className="m-0 mt-2 flex list-none flex-wrap gap-2 p-0">
          {STEPS.map((s, i) => (
            <li key={s}>
              {i === st ? <span className="inline-flex min-h-9 items-center bg-ai px-3.5 text-[13px] font-semibold text-ink">{s} · now</span>
                : i < st ? <span className="inline-flex min-h-9 items-center border border-[#5A5650] px-3.5 text-[13px] font-semibold text-body">✓ {s}</span>
                : <span className="inline-flex min-h-9 items-center border border-dashed border-[#3A3A3A] px-3.5 text-[13px] font-semibold text-[#6E6A62]">{s}</span>}
            </li>
          ))}
        </ol>
        {st < 0 && <p className="m-0 text-xs text-muted">Status: {vllm.status}</p>}
      </Section>
      <Section label="Where it lives" id="where">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#6E6A62]">request →</span>
          {COMP.map((c, i) => (
            <span key={c} className="contents">
              {c === vllm.component
                ? <span className="inline-flex min-h-11 flex-col justify-center bg-ai px-3.5 py-1 text-sm font-semibold text-ink"><span className="text-[10px] tracking-widest">MY CHANGE</span>{c}</span>
                : <span className="inline-flex min-h-11 items-center border border-[#3A3A3A] px-3.5 text-sm font-semibold text-soft">{c}</span>}
              {i < COMP.length - 1 && <span aria-hidden="true" className="text-[#5A5650]">→</span>}
            </span>
          ))}
          <span className="text-xs font-semibold text-[#6E6A62]">→ tokens</span>
        </div>
        <Prose>[One or two sentences on why this part of vLLM was the right place for the change.]</Prose>
      </Section>
      <Section label="Benchmark" id="bench">
        <Table cols={['Metric', 'Before', 'After', 'Change']} rows={[
          ['Throughput (tok/s)', '[N]', '[N]', <b key="t">[+X%]</b>],
          ['Latency p50 (ms)', '[N]', '[N]', '[−X%]'],
          ['Latency p99 (ms)', '[N]', '[N]', '[−X%]'],
        ]} />
        <p className="m-0 font-mono text-[13px] text-muted">setup: [GPU] · [model] · [workload]</p>
      </Section>
      <Section label="Receipts" id="receipts"><Receipts items={['The PR', 'Issue / RFC', 'Benchmark script', 'A model I served']} /></Section>
    </Stage>
  )
}
