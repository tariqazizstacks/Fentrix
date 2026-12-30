import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

function Scene({ reduce }: { reduce: boolean }) {
  const outer = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Group>(null)
  const wire = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)
  const green = useRef<THREE.PointLight>(null)
  const orange = useRef<THREE.PointLight>(null)

  const stars = useMemo(() => {
    const n = 260
    const a = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const r = 3 + Math.random() * 3.5, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1)
      a[i * 3] = r * Math.sin(p) * Math.cos(t); a[i * 3 + 1] = r * Math.sin(p) * Math.sin(t); a[i * 3 + 2] = r * Math.cos(p)
    }
    return a
  }, [])

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime
    if (outer.current) {
      outer.current.rotation.y = THREE.MathUtils.lerp(outer.current.rotation.y, s.pointer.x * 0.6, 0.05)
      outer.current.rotation.x = THREE.MathUtils.lerp(outer.current.rotation.x, -s.pointer.y * 0.4, 0.05)
    }
    if (reduce) return
    if (inner.current) { inner.current.rotation.y += dt * 0.22; inner.current.rotation.x += dt * 0.08 }
    if (wire.current) wire.current.rotation.y -= dt * 0.35
    if (ring.current) ring.current.rotation.z += dt * 0.4
    green.current?.position.set(Math.cos(t * 0.9) * 4, Math.sin(t * 0.7) * 2, 3)
    orange.current?.position.set(-Math.cos(t * 0.8) * 4, -Math.sin(t * 0.6) * 2, 2.5)
  })

  return (
    <>
      <ambientLight intensity={0.35} color="#0d2a1c" />
      <pointLight ref={green} color="#00F078" intensity={55} distance={16} position={[4, 1, 3]} />
      <pointLight ref={orange} color="#FF6B35" intensity={45} distance={16} position={[-4, -1, 2.5]} />
      <group ref={outer}>
        <group ref={inner}>
          <mesh>
            <icosahedronGeometry args={[1.35, 1]} />
            <meshStandardMaterial color="#0B1112" metalness={0.9} roughness={0.28} flatShading />
          </mesh>
          <mesh ref={wire}>
            <icosahedronGeometry args={[1.95, 1]} />
            <meshBasicMaterial color="#00F078" wireframe transparent opacity={0.32} />
          </mesh>
        </group>
        <mesh ref={ring} rotation={[1.2, 0.2, 0]}>
          <torusGeometry args={[2.55, 0.012, 8, 180]} />
          <meshBasicMaterial color="#FF6B35" transparent opacity={0.85} />
        </mesh>
        <mesh rotation={[0.4, 1.1, 0]}>
          <torusGeometry args={[2.9, 0.008, 8, 180]} />
          <meshBasicMaterial color="#39FF88" transparent opacity={0.45} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={stars.length / 3} array={stars} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial size={0.035} color="#39FF88" transparent opacity={0.7} sizeAttenuation />
        </points>
      </group>
    </>
  )
}

export default function HeroScene() {
  const reduce = !!useReducedMotion()
  return (
    <Canvas
  dpr={[1, 1.75]}
  camera={{ position: [0, 0, 7], fov: 40 }}
  gl={{ antialias: true, alpha: true }}
  aria-hidden
  style={{ pointerEvents: 'none' }}
>
    <Scene reduce={reduce} />
    </Canvas>
  )
}
