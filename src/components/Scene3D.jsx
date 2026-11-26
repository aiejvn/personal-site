import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Edges, Float, Grid, PresentationControls, Text } from '@react-three/drei'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import antonUrl from '@fontsource/anton/files/anton-latin-400-normal.woff?url'
import interUrl from '@fontsource/inter/files/inter-latin-600-normal.woff?url'

const W = 4.2, D = 2.6, H = 0.3
const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function useGo() {
  const nav = useNavigate()
  return (to) => {
    if (!to) return
    if (to.startsWith('#')) document.querySelector(to)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else nav(to)
  }
}
const hoverOn = () => { document.body.style.cursor = 'pointer' }
const hoverOff = () => { document.body.style.cursor = '' }

function Chip({ chip, position, accent, size = [1.2, 0.8] }) {
  const go = useGo()
  const [hover, setHover] = useState(false)
  const [w, d] = size
  const lift = hover ? 0.2 : 0.09
  return (
    <group position={position}>
      <group position={[0, lift, 0]}>
        <mesh onClick={(e) => { e.stopPropagation(); go(chip.to) }}
          onPointerOver={(e) => { e.stopPropagation(); setHover(true); hoverOn() }}
          onPointerOut={() => { setHover(false); hoverOff() }}>
          <boxGeometry args={[w, 0.14, d]} />
          <meshStandardMaterial color="#121212" roughness={0.8} />
          <Edges color={hover ? accent : '#505050'} />
        </mesh>
        <group position={[-w / 2 + 0.1, 0.075, -d / 2 + 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
          <Text font={interUrl} fontSize={size[0] > 2 ? 0.16 : 0.11} color={accent} anchorX="left" anchorY="top" letterSpacing={0.08}>{chip.type}</Text>
          <Text font={antonUrl} fontSize={size[0] > 2 ? 0.5 : 0.27} color="#EFE8D6" anchorX="left" anchorY="top" position={[0, -0.18, 0]} maxWidth={w - 0.2}>{chip.label}</Text>
          {chip.sub && <Text font={interUrl} fontSize={0.15} color="#A8A295" anchorX="left" anchorY="top" position={[0, -0.78, 0]} maxWidth={w - 0.2}>{chip.sub}</Text>}
        </group>
      </group>
    </group>
  )
}

function Platform({ p, position, delay = 0, accent, side }) {
  const go = useGo()
  const g = useRef()
  const start = useRef(null)
  useFrame(({ clock }) => {
    if (!g.current) return
    if (reduced) { g.current.position.y = 0; return }
    if (start.current === null) start.current = clock.elapsedTime + delay
    const k = Math.min(1, Math.max(0, (clock.elapsedTime - start.current) / 0.9))
    const e = 1 - Math.pow(1 - k, 3)
    g.current.position.y = -1.4 * (1 - e)
    g.current.visible = k > 0
  })
  const chips = p.chips || []
  const spots = chips.length === 1 ? [[0, 0]] : [[-1.35, -0.5], [0, 0.1], [1.35, 0.7]]
  return (
    <group position={position}>
      <group ref={g}>
        <Float speed={reduced ? 0 : 1.1} rotationIntensity={0} floatIntensity={reduced ? 0 : 0.35} floatingRange={[-0.05, 0.08]}>
          <mesh>
            <boxGeometry args={[W, H, D]} />
            {[side, side, '#161616', '#0e0e0e', accent, side].map((c, i) => <meshStandardMaterial key={i} attach={`material-${i}`} color={c} roughness={0.85} />)}
            <Edges color={accent} />
          </mesh>
          <group position={[0, H / 2 + 0.36, -D / 2 + 0.03]}>
            <mesh onClick={(e) => { e.stopPropagation(); go(p.to) }} onPointerOver={p.to ? hoverOn : undefined} onPointerOut={p.to ? hoverOff : undefined}>
              <boxGeometry args={[W, 0.72, 0.06]} />
              <meshStandardMaterial color={accent} roughness={0.9} />
            </mesh>
            <Text font={antonUrl} fontSize={0.42} color="#0B0B0B" anchorX="left" anchorY="middle" position={[-W / 2 + 0.2, 0, 0.035]}>{p.title.toUpperCase()}</Text>
            <Text font={interUrl} fontSize={0.16} color="#0B0B0B" anchorX="right" anchorY="middle" position={[W / 2 - 0.2, 0, 0.035]}>{p.n}</Text>
          </group>
          {chips.map((c, i) => (
            <Chip key={i} chip={c} accent={accent} position={[spots[i][0], H / 2, spots[i][1]]} size={chips.length === 1 ? [3.2, 1.6] : [1.3, 0.85]} />
          ))}
        </Float>
      </group>
    </group>
  )
}

export default function Scene3D({ platforms, accent, side, camera = [5.2, 4.6, 7.2], fov = 34, target = [0, 0.2, 0] }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: camera, fov }} onCreated={({ camera: c }) => c.lookAt(...target)} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 8, 6]} intensity={1.4} />
      <PresentationControls global snap polar={[-0.25, 0.25]} azimuth={[-0.7, 0.7]} speed={1.4}>
        <group>
          {platforms.map((p, i) => (
            <Platform key={i} p={p} position={p.position || [0, 0, 0]} delay={0.15 + i * 0.15} accent={accent} side={side} />
          ))}
        </group>
      </PresentationControls>
      <Grid position={[0, -1.3, 0]} args={[40, 40]} cellSize={0.8} cellThickness={0.6} cellColor="#222222" sectionSize={4} sectionThickness={0.8} sectionColor="#2e2e2e" fadeDistance={22} fadeStrength={1.5} infiniteGrid />
      <ContactShadows position={[0, -1.29, 0]} opacity={0.55} blur={2.6} scale={24} far={4} />
    </Canvas>
  )
}
