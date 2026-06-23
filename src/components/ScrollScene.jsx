import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Wraps a section so that as it enters/exits the viewport, it scales up
// slightly and gains depth (z-translate via scale + perspective) and
// fades, simulating a camera push-in / pull-out like a movie scene cut.
export default function ScrollScene({ children, intensity = 1 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'], // tracks full enter-to-exit range
  })

  // Scale: starts smaller (far away), peaks at 1 in the middle, slightly
  // overshoots while leaving (camera pushes past it)
  const scale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [0.86, 1, 1, 1.06 * intensity + (1 - intensity)]
  )

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.85, 1],
    [0, 1, 1, 0]
  )

  // Subtle depth blur on enter/exit edges, like a rack-focus
  const blur = useTransform(
    scrollYProgress,
    [0, 0.12, 0.85, 1],
    [6, 0, 0, 6]
  )

  const filter = useTransform(blur, (v) => `blur(${v}px)`)

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <motion.div
        style={{
          scale,
          opacity,
          filter,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity, filter',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
