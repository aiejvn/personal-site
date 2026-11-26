import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Mirror vercel.json rewrites locally so /api/resume/* and /api/site.json work in dev and preview.
const localRewrites = () => {
  const rw = (req, _res, next) => {
    if (req.url.startsWith('/api/resume/')) req.url = req.url.replace('/api/resume/', '/resumes/')
    else if (req.url === '/api/site.json') req.url = '/data/site.json'
    next()
  }
  return {
    name: 'local-rewrites',
    configureServer: (s) => { s.middlewares.use(rw) },
    configurePreviewServer: (s) => { s.middlewares.use(rw) },
  }
}

export default defineConfig({
  plugins: [localRewrites(), react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 1200 },
})
