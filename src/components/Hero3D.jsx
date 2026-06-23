import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { useRef, Suspense } from 'react'
import { useNavigate } from 'react-router-dom'
import ShatterTitle from './ShatterTitle'

const WA = 'https://wa.me/919976491145'

function SpinningPhone() {
  const mesh = useRef()
  useFrame((s) => {
    mesh.current.rotation.y += 0.007
    mesh.current.position.y = Math.sin(s.clock.elapsedTime * 0.8) * 0.18
  })
  return (
    <group ref={mesh}>
      <mesh castShadow>
        <boxGeometry args={[1.15, 2.35, 0.12]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[0.95, 2.0, 0.01]} />
        <meshStandardMaterial color="#0d0d1a" metalness={0.9} roughness={0.1} emissive="#1a0a4a" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, -1.0, 0.07]}>
        <boxGeometry args={[0.3, 0.05, 0.001]} />
        <meshStandardMaterial color="#b8860b" emissive="#b8860b" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

function Ring({ radius, speed, color, tilt }) {
  const mesh = useRef()
  useFrame((s) => {
    mesh.current.rotation.z += speed
    mesh.current.rotation.x = tilt + Math.sin(s.clock.elapsedTime * 0.25) * 0.08
  })
  return (
    <mesh ref={mesh}>
      <torusGeometry args={[radius, 0.012, 8, 100]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
    </mesh>
  )
}

export default function Hero3D() {
  const navigate = useNavigate()
  const openWA = () => window.open(WA, '_blank')

  return (
    <div className="cinematic-bg" style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '100px 20px 60px', zIndex: 10 }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: '0.72rem', letterSpacing: '0.45em', color: '#b8860b', marginBottom: 18 }}>CHENNAI'S PREMIER</div>

        <ShatterTitle
          text="AJ & Co"
          delay={0.1}
          style={{
            fontFamily: 'Orbitron,sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(3.5rem,10vw,7.5rem)',
            lineHeight: 0.9,
            background: 'linear-gradient(135deg,#b8860b 0%,#ffd700 45%,#ff4500 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: 14,
          }}
        />

        <div style={{ fontFamily: 'Orbitron,sans-serif', fontSize: '0.8rem', letterSpacing: '0.35em', color: '#555', marginBottom: 10 }}>MOBILE SERVICE & SALES</div>
        <div style={{ fontFamily: 'Rajdhani,sans-serif', color: '#b8860b', fontSize: '0.95rem', letterSpacing: '0.1em' }}>No.610 TNHB Ayapakkam · Chennai 600077</div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 1.1 }}
        style={{ width: '100%', maxWidth: 480, height: 320, margin: '40px 0', border: '1px solid rgba(184,134,11,0.22)', borderRadius: 16, background: 'rgba(0,0,0,0.45)', overflow: 'hidden' }}>
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.15} />
          <pointLight position={[5, 5, 5]} color="#b8860b" intensity={3} />
          <pointLight position={[-5, -3, 3]} color="#ff2200" intensity={1.5} />
          <pointLight position={[0, 5, -3]} color="#4400ff" intensity={1} />
          <Suspense fallback={null}>
            <SpinningPhone />
            <Ring radius={2.4} speed={0.005} color="#b8860b" tilt={0.3} />
            <Ring radius={3.1} speed={-0.003} color="#8b0000" tilt={1.1} />
            <Ring radius={4} speed={0.002} color="#2200aa" tilt={0.6} />
          </Suspense>
        </Canvas>
      </motion.div>

      <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.9 }}
        style={{ maxWidth: 520, color: '#999', fontSize: '1.05rem', lineHeight: 1.85, marginBottom: 45 }}>
        Expert repairs · Premium accessories · Unbeatable prices<br />
        <span style={{ color: '#ffd700' }}>Same-day service · 6-month warranty · OEM-grade parts</span>
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }}
        style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={() => navigate('/services')}>Our Services</button>
        <button className="btn-primary" onClick={() => navigate('/products')} style={{ background: 'linear-gradient(135deg,#4b0082,#8b00ff)' }}>Shop Products</button>
        <button className="btn-whatsapp" onClick={openWA}>💬 WhatsApp Now</button>
        <button className="btn-outline" onClick={() => navigate('/about')}>About Us</button>
      </motion.div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', color: '#333', fontSize: '0.7rem', fontFamily: 'Orbitron,sans-serif', letterSpacing: '0.25em' }}>
        ↓ SCROLL ↓
      </motion.div>
    </div>
  )
}
