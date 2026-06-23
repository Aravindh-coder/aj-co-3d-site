import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function ShatterTitle({ text, style = {}, delay = 0 }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 50)
    return () => clearTimeout(t)
  }, [])

  const letters = text.split('')

  // Pull gradient-related keys out so we can apply them per-letter
  // instead of on the parent h1 (filter on children breaks clip-text).
  const {
    background,
    WebkitBackgroundClip,
    backgroundClip,
    WebkitTextFillColor,
    ...restStyle
  } = style

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '20px 40px',
        borderRadius: 20,
        background: 'radial-gradient(ellipse at center, rgba(0,0,10,0.6) 0%, rgba(0,0,10,0.25) 60%, transparent 100%)',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)',
      }}
    >
      <h1
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          perspective: 1200,
          position: 'relative',
          ...restStyle,
        }}
      >
        {letters.map((ch, i) => {
          const fromX = (Math.random() - 0.5) * 900
          const fromY = (Math.random() - 0.5) * 600
          const fromZ = -400 - Math.random() * 600
          const fromRotX = (Math.random() - 0.5) * 180
          const fromRotY = (Math.random() - 0.5) * 180
          const fromRotZ = (Math.random() - 0.5) * 90

          return (
            <motion.span
              key={i}
              initial={{
                opacity: 0,
                x: fromX,
                y: fromY,
                z: fromZ,
                rotateX: fromRotX,
                rotateY: fromRotY,
                rotateZ: fromRotZ,
              }}
              animate={
                ready
                  ? {
                      opacity: 1,
                      x: 0,
                      y: 0,
                      z: 0,
                      rotateX: 0,
                      rotateY: 0,
                      rotateZ: 0,
                    }
                  : {}
              }
              transition={{
                delay: delay + i * 0.045,
                duration: 1.1,
                type: 'spring',
                stiffness: 90,
                damping: 12,
              }}
              style={{
                display: 'inline-block',
                transformStyle: 'preserve-3d',
                willChange: 'transform, opacity',
                whiteSpace: ch === ' ' ? 'pre' : 'normal',
                background: background || 'linear-gradient(135deg,#b8860b 0%,#ffd700 45%,#ff4500 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: '#ffd700', // fallback for browsers without bg-clip support
                textShadow: '0 0 18px rgba(255,180,0,0.55), 0 4px 10px rgba(0,0,0,0.8)',
              }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          )
        })}
      </h1>
    </div>
  )
}
