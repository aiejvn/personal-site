// Every bracketed value is a placeholder to replace with real content.
export const profile = {
  name: '[Your Name]',
  university: '[University]',
  program: '[Program]',
  year: '[Year]',
  linkedin: 'https://www.linkedin.com/',
  resumePdf: '#',
  domain: '[yourdomain]',
}

export const ACCENTS = { ai: '#FFE600', swe: '#FF2E88', hw: '#EFE8D6', agents: '#7DD3FC' }
export const SIDES = { ai: '#9C8E00', swe: '#9E1C56', hw: '#8F8A80', agents: '#3E7FA0' }

export const tracks = [
  { id: 'ai', label: 'AI', to: '/' },
  { id: 'swe', label: 'SWE', to: '/swe' },
  { id: 'hw', label: 'Hardware', to: '/hardware' },
]

export const aiTabs = [
  { id: 'home', label: 'Overview', to: '/' },
  { id: 'ml', label: 'ML', to: '/ai/ml' },
  { id: 'train', label: 'LLM training', to: '/ai/training' },
  { id: 'tune', label: 'LLM fine-tuning', to: '/ai/fine-tuning' },
  { id: 'serve', label: 'LLM serving', to: '/ai/serving' },
]

export const experience = [
  { role: '[Role]', org: '[Company] · Toronto', when: '[YYYY] – now' },
  { role: '[Role]', org: '[Company] · [City]', when: '[YYYY] – [YYYY]' },
  { role: '[Role]', org: '[Lab / club / team]', when: '[YYYY] – [YYYY]' },
]

// The four AI stages, shown as floating platforms on the overview.
export const aiStages = [
  { n: '01', title: 'ML', to: '/ai/ml', big: '[RESULT]', unit: 'strongest ML project', line: '[One line: your strongest ML project and its result.]' },
  { n: '02', title: 'Training', to: '/ai/training', big: '[N] MODELS', unit: 'trained from scratch', line: '[N] models trained from scratch · #[X] of [N] in [competition]' },
  { n: '03', title: 'Fine-tuning', to: '/ai/fine-tuning', big: '[+X%]', unit: 'on [eval] vs. base', line: '[Base model] tuned for [task] · [+X%] on [eval]' },
  { n: '04', title: 'Serving', to: '/ai/serving', big: 'vLLM', unit: 'contribution in progress', line: 'Contributing to vLLM · [serving result]' },
]

// vLLM: leave status/component as placeholders until they are real.
export const vllm = {
  status: '[status]', // one of: Issue, Design, PR open, In review, Merged
  component: '[component]', // one of: API server, Scheduler, KV cache, Attention kernels, Sampler
}
