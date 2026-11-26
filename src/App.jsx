import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AIHome from './pages/AIHome'
import { AIML, AIServe, AITrain, AITune } from './pages/AIPages'
import { Hardware, SWE } from './pages/Track'
import Agents from './pages/Agents'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Routes>
        <Route path="/" element={<AIHome />} />
        <Route path="/ai" element={<Navigate to="/" replace />} />
        <Route path="/ai/ml" element={<AIML />} />
        <Route path="/ai/training" element={<AITrain />} />
        <Route path="/ai/fine-tuning" element={<AITune />} />
        <Route path="/ai/serving" element={<AIServe />} />
        <Route path="/swe" element={<SWE />} />
        <Route path="/hardware" element={<Hardware />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
