// POST /api/fit  {"job_description": "..."}  →  best track + requirements matched to evidence.
// Prototype: keyword rules. Never claims a skill that is not in a resume.
const KNOWN = [
  [/llm|language model/, 'LLM experience', 'yes', 'Trains, fine-tunes and serves language models', '/api/resume/ai.txt'],
  [/pretrain|from scratch|model training|training models/, 'Model training', 'yes', '[N] models trained for [competition], #[X] of [N]', '/api/resume/ai.txt'],
  [/fine-tun|finetun|lora|\bsft\b|rlhf/, 'Fine-tuning', 'yes', '[Base model] for [task], [+X%] on [eval]', '/api/resume/ai.txt'],
  [/inference|serving|vllm|latency|throughput/, 'Inference / serving', 'partial', 'vLLM contribution, in progress', '/api/resume/ai.txt'],
  [/pytorch|cuda|kubernetes|k8s|rust|c\+\+|distributed/, 'Other listed tools', 'unknown', 'Not found in resume', null],
]
function route(t) {
  if (/firmware|embedded|fpga|pcb|rtl|verilog|microcontroller|hardware/.test(t)) return 'hardware'
  if (/llm|language model|machine learning|\bml\b|pytorch|inference|vllm|fine-tun|pretrain|\bai\b/.test(t)) return 'ai'
  if (/backend|frontend|full.?stack|\bapi\b|web|distributed|microservice/.test(t)) return 'swe'
  return 'ai'
}
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Use POST with {"job_description": "..."}' })
  }
  let body = req.body
  if (typeof body === 'string') { try { body = JSON.parse(body) } catch { body = {} } }
  const jd = body && body.job_description
  if (!jd || typeof jd !== 'string') return res.status(400).json({ error: 'job_description (string) is required' })
  const t = jd.slice(0, 20000).toLowerCase()
  const best = route(t)
  return res.status(200).json({
    best_track: best,
    resume: `/api/resume/${best}.txt`,
    requirements: KNOWN.filter(([re]) => re.test(t)).map(([, requirement, match, evidence, source]) => ({ requirement, match, evidence, source })),
    note: 'Prototype: keyword matching. The real endpoint runs a model over the resumes and cites lines.',
  })
}
