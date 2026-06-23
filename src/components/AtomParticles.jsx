import { useEffect, useRef } from 'react'

export default function AtomParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    let t = 0

    // Nano particles
    const nano = Array.from({ length: 300 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.3,
      hue: Math.random() > 0.5 ? 42 : 15, // gold or red-orange
      opacity: Math.random() * 0.5 + 0.1,
      pulse: Math.random() * Math.PI * 2
    }))

    // Atom orbits
    const atoms = Array.from({ length: 5 }, (_, i) => ({
      cx: Math.random() * W, cy: Math.random() * H,
      rx: 60 + Math.random() * 80,
      ry: 20 + Math.random() * 40,
      angle: (i / 5) * Math.PI,
      speed: 0.003 + Math.random() * 0.004,
      tilt: Math.random() * Math.PI,
      color: Math.random() > 0.5 ? '#b8860b' : '#8b0000',
      electronAngle: Math.random() * Math.PI * 2
    }))

    let animId
    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,5,0.18)'
      ctx.fillRect(0, 0, W, H)
      t += 0.01

      // nano particles
      nano.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x > W) p.x = 0; if (p.x < 0) p.x = W
        if (p.y > H) p.y = 0; if (p.y < 0) p.y = H
        const pulse = Math.sin(t * 2 + p.pulse) * 0.3 + 0.7
        ctx.globalAlpha = p.opacity * pulse
        ctx.fillStyle = `hsl(${p.hue},80%,55%)`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })

      // connect nearby nano particles
      ctx.globalAlpha = 0.06
      for (let i = 0; i < nano.length; i++) {
        for (let j = i + 1; j < nano.length; j++) {
          const dx = nano[i].x - nano[j].x, dy = nano[i].y - nano[j].y
          const d = Math.sqrt(dx*dx + dy*dy)
          if (d < 80) {
            ctx.strokeStyle = '#b8860b'
            ctx.lineWidth = 0.4
            ctx.beginPath()
            ctx.moveTo(nano[i].x, nano[i].y)
            ctx.lineTo(nano[j].x, nano[j].y)
            ctx.stroke()
          }
        }
      }

      // atom orbits
      atoms.forEach(a => {
        a.electronAngle += a.speed
        ctx.globalAlpha = 0.12
        ctx.strokeStyle = a.color
        ctx.lineWidth = 0.8
        ctx.save()
        ctx.translate(a.cx, a.cy)
        ctx.rotate(a.tilt)
        ctx.beginPath()
        ctx.ellipse(0, 0, a.rx, a.ry, 0, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()

        // nucleus
        ctx.globalAlpha = 0.5
        const grd = ctx.createRadialGradient(a.cx, a.cy, 0, a.cx, a.cy, 8)
        grd.addColorStop(0, '#ffd700')
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(a.cx, a.cy, 8, 0, Math.PI * 2)
        ctx.fill()

        // electron
        const ex = a.cx + Math.cos(a.electronAngle + a.tilt) * a.rx * Math.cos(a.tilt) - Math.sin(a.electronAngle + a.tilt) * a.ry * Math.sin(a.tilt)
        const ey = a.cy + Math.cos(a.electronAngle + a.tilt) * a.rx * Math.sin(a.tilt) + Math.sin(a.electronAngle + a.tilt) * a.ry * Math.cos(a.tilt)

        ctx.globalAlpha = 0.9
        const eg = ctx.createRadialGradient(ex, ey, 0, ex, ey, 5)
        eg.addColorStop(0, '#fff')
        eg.addColorStop(0.4, a.color)
        eg.addColorStop(1, 'transparent')
        ctx.fillStyle = eg
        ctx.beginPath()
        ctx.arc(ex, ey, 5, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 1
      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize) }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'fixed', top: 0, left: 0,
      width: '100%', height: '100%',
      zIndex: 0, pointerEvents: 'none'
    }} />
  )
}
