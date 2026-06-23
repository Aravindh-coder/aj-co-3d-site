import { useEffect, useRef } from 'react'

export default function CinematicBG() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    let t = 0, animId
    let mouseX = W / 2, mouseY = H / 2
    let scrollY = 0
    let shards = []
    let shatterActive = false
    let shatterTimer = 0

    // ── Track mouse for parallax ──
    window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY })

    // ── Track scroll for glass shatter ──
    let lastScroll = 0
    window.addEventListener('scroll', () => {
      const cur = window.scrollY
      const delta = Math.abs(cur - lastScroll)
      scrollY = cur
      if (delta > 40 && !shatterActive) triggerShatter()
      lastScroll = cur
    })

    // ── Glass shatter system ──
    function triggerShatter() {
      shatterActive = true
      shatterTimer = 0
      shards = []
      const cx = Math.random() * W
      const cy = Math.random() * H * 0.6
      for (let i = 0; i < 28; i++) {
        const angle = (i / 28) * Math.PI * 2 + Math.random() * 0.3
        const len = 40 + Math.random() * 120
        shards.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * (2 + Math.random() * 5),
          vy: Math.sin(angle) * (2 + Math.random() * 5) - Math.random() * 3,
          gravity: 0.12 + Math.random() * 0.08,
          rot: Math.random() * Math.PI * 2,
          rotV: (Math.random() - 0.5) * 0.18,
          w: 8 + Math.random() * 40,
          h: 4 + Math.random() * 20,
          alpha: 0.9,
          color: Math.random() > 0.5 ? '#00ffcc' : '#b8860b',
        })
      }
    }

    function drawShatter() {
      if (!shatterActive) return
      shatterTimer++
      let allDead = true
      shards.forEach(s => {
        s.x += s.vx; s.y += s.vy; s.vy += s.gravity
        s.rot += s.rotV; s.alpha -= 0.013
        if (s.alpha > 0) {
          allDead = false
          ctx.save()
          ctx.translate(s.x, s.y)
          ctx.rotate(s.rot)
          ctx.globalAlpha = s.alpha
          ctx.strokeStyle = s.color
          ctx.lineWidth = 1.2
          ctx.shadowColor = s.color
          ctx.shadowBlur = 8
          ctx.beginPath()
          ctx.rect(-s.w / 2, -s.h / 2, s.w, s.h)
          ctx.stroke()
          // glass glint
          ctx.globalAlpha = s.alpha * 0.3
          ctx.fillStyle = 'rgba(200,240,255,0.4)'
          ctx.fill()
          ctx.restore()
        }
      })
      if (allDead) shatterActive = false
    }

    // ── Neural network ──
    const nodes = Array.from({ length: 90 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      ox: 0, oy: 0,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 2.5 + 0.5,
      pulse: Math.random() * Math.PI * 2,
      type: Math.random() > 0.65 ? 'ai' : 'particle'
    }))
    nodes.forEach(n => { n.ox = n.x; n.oy = n.y })

    // ── UFOs ──
    const ufos = Array.from({ length: 5 }, () => ({
      x: Math.random() * W, y: 60 + Math.random() * 220,
      speed: 0.5 + Math.random() * 0.8,
      wobble: Math.random() * Math.PI * 2,
      size: 30 + Math.random() * 22,
      beamActive: true, beamTimer: 0,
      hue: Math.random() > 0.5 ? '#00ffcc' : '#b8860b'
    }))

    // ── Satellites ──
    const satellites = Array.from({ length: 4 }, (_, i) => ({
      orbitX: W * 0.15 + (W * 0.7 * i / 3),
      orbitY: H * 0.25 + Math.random() * H * 0.35,
      orbitRX: 70 + Math.random() * 80,
      orbitRY: 18 + Math.random() * 35,
      angle: (i / 4) * Math.PI * 2,
      speed: 0.006 + Math.random() * 0.006,
      tilt: Math.random() * Math.PI
    }))

    // ── Floating orbs ──
    const orbs = Array.from({ length: 8 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
      radius: 18 + Math.random() * 30,
      hue: Math.random() > 0.5 ? 42 : 0,
      phase: Math.random() * Math.PI * 2
    }))

    // ── AI circuit lines ──
    const circuits = Array.from({ length: 12 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      segments: Array.from({ length: 5 }, () => ({
        dx: (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 60),
        dy: (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 40),
      })),
      pulse: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.02,
      color: Math.random() > 0.5 ? '#00ffcc' : '#b8860b'
    }))

    // ── 3D perspective grid ──
    function drawPerspectiveGrid() {
      const horizon = H * 0.42 + (mouseY - H / 2) * 0.03
      const vpX = W / 2 + (mouseX - W / 2) * 0.04

      // floor grid
      ctx.globalAlpha = 0.07
      ctx.strokeStyle = '#b8860b'
      ctx.lineWidth = 0.6
      for (let gx = -8; gx <= 8; gx++) {
        ctx.beginPath()
        ctx.moveTo(vpX + gx * 80, horizon)
        ctx.lineTo(vpX + gx * 800, H + 100)
        ctx.stroke()
      }
      for (let d = 0; d < 14; d++) {
        const pct = d / 13
        const y = horizon + (H + 100 - horizon) * (pct * pct)
        const spread = 80 + 800 * pct
        ctx.beginPath()
        ctx.moveTo(vpX - spread, y)
        ctx.lineTo(vpX + spread, y)
        ctx.stroke()
      }

      // ceiling grid (mirror)
      ctx.globalAlpha = 0.035
      ctx.strokeStyle = '#4400ff'
      for (let gx = -8; gx <= 8; gx++) {
        ctx.beginPath()
        ctx.moveTo(vpX + gx * 80, horizon)
        ctx.lineTo(vpX + gx * 800, -100)
        ctx.stroke()
      }
      for (let d = 0; d < 8; d++) {
        const pct = d / 7
        const y = horizon - (horizon + 100) * (pct * pct)
        const spread = 80 + 800 * pct
        ctx.beginPath()
        ctx.moveTo(vpX - spread, y)
        ctx.lineTo(vpX + spread, y)
        ctx.stroke()
      }
    }

    function drawCircuits() {
      circuits.forEach(c => {
        c.pulse += c.speed
        const glow = Math.sin(c.pulse) * 0.5 + 0.5
        ctx.globalAlpha = 0.06 + glow * 0.09
        ctx.strokeStyle = c.color
        ctx.lineWidth = 1
        ctx.shadowColor = c.color
        ctx.shadowBlur = 4
        ctx.beginPath()
        let cx2 = c.x, cy2 = c.y
        ctx.moveTo(cx2, cy2)
        c.segments.forEach(seg => {
          if (Math.random() > 0.5) { cx2 += seg.dx; ctx.lineTo(cx2, cy2) }
          else { cy2 += seg.dy; ctx.lineTo(cx2, cy2) }
        })
        ctx.stroke()
        ctx.shadowBlur = 0
        // dot at joints
        ctx.globalAlpha = glow * 0.5
        ctx.fillStyle = c.color
        ctx.beginPath()
        ctx.arc(cx2, cy2, 2.5, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    function drawUFO(u) {
      u.beamTimer++
      if (u.beamTimer > 100) { u.beamActive = !u.beamActive; u.beamTimer = 0 }
      const wobY = Math.sin(t * 60 * 0.025 + u.wobble) * 14

      // parallax offset
      const px = (mouseX - W / 2) * 0.012
      const py = (mouseY - H / 2) * 0.008

      const ux = u.x + px, uy = u.y + wobY + py

      if (u.beamActive) {
        const grad = ctx.createLinearGradient(ux, uy + u.size * 0.3, ux, uy + 200)
        grad.addColorStop(0, 'rgba(0,255,200,0.3)')
        grad.addColorStop(1, 'rgba(0,255,200,0)')
        ctx.globalAlpha = 0.65
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.moveTo(ux - u.size * 0.45, uy + u.size * 0.3)
        ctx.lineTo(ux + u.size * 0.45, uy + u.size * 0.3)
        ctx.lineTo(ux + u.size * 0.18, uy + 200)
        ctx.lineTo(ux - u.size * 0.18, uy + 200)
        ctx.closePath(); ctx.fill()
      }

      // saucer body with glow
      ctx.globalAlpha = 0.9
      ctx.shadowColor = u.hue; ctx.shadowBlur = 14
      ctx.fillStyle = '#0d0d1f'
      ctx.strokeStyle = u.hue
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.ellipse(ux, uy, u.size, u.size * 0.27, 0, 0, Math.PI * 2)
      ctx.fill(); ctx.stroke()

      // dome
      ctx.fillStyle = 'rgba(0,255,200,0.1)'
      ctx.strokeStyle = 'rgba(0,255,200,0.45)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.ellipse(ux, uy - u.size * 0.14, u.size * 0.52, u.size * 0.26, 0, Math.PI, 0)
      ctx.fill(); ctx.stroke()

      // lights
      const lc = ['#ff0040', '#00ff88', '#ffff00', '#00aaff', '#ff00ff']
      for (let li = 0; li < 6; li++) {
        const lx = ux - u.size * 0.8 + (u.size * 1.6 / 5) * li
        const ly = uy + u.size * 0.08
        const blink = Math.sin(t * 6 + li * 1.3) > 0
        ctx.globalAlpha = blink ? 1 : 0.2
        ctx.fillStyle = lc[li % lc.length]
        ctx.shadowColor = lc[li % lc.length]; ctx.shadowBlur = 6
        ctx.beginPath(); ctx.arc(lx, ly, 3.5, 0, Math.PI * 2); ctx.fill()
      }
      ctx.shadowBlur = 0

      u.x += u.speed
      if (u.x > W + 120) u.x = -120
    }

    function drawSatellite(s) {
      s.angle += s.speed
      const px = (mouseX - W / 2) * 0.006
      const py = (mouseY - H / 2) * 0.004
      const sx = s.orbitX + Math.cos(s.angle) * s.orbitRX + px
      const sy = s.orbitY + Math.sin(s.angle) * s.orbitRY * Math.cos(s.tilt) + py

      ctx.globalAlpha = 0.07
      ctx.strokeStyle = '#b8860b'
      ctx.lineWidth = 0.7
      ctx.save()
      ctx.translate(s.orbitX + px, s.orbitY + py)
      ctx.rotate(s.tilt)
      ctx.beginPath()
      ctx.ellipse(0, 0, s.orbitRX, s.orbitRY, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      ctx.globalAlpha = 0.9
      ctx.fillStyle = '#b0b8cc'
      ctx.strokeStyle = '#ffd700'
      ctx.lineWidth = 0.8
      ctx.fillRect(sx - 7, sy - 3.5, 14, 7)
      ctx.strokeRect(sx - 7, sy - 3.5, 14, 7)
      ctx.fillStyle = '#1a3a7a'
      ctx.strokeStyle = '#3377ff'
      ctx.fillRect(sx - 25, sy - 2, 14, 4)
      ctx.strokeRect(sx - 25, sy - 2, 14, 4)
      ctx.fillRect(sx + 11, sy - 2, 14, 4)
      ctx.strokeRect(sx + 11, sy - 2, 14, 4)
      // signal pulse
      ctx.globalAlpha = Math.sin(t * 4 + s.angle) * 0.3 + 0.1
      ctx.strokeStyle = '#ffd700'
      ctx.lineWidth = 0.5
      ctx.beginPath()
      ctx.arc(sx, sy, 12 + Math.sin(t * 4) * 4, 0, Math.PI * 2)
      ctx.stroke()
    }

    function drawOrb(o) {
      o.x += o.vx; o.y += o.vy
      if (o.x < -60 || o.x > W + 60) o.vx *= -1
      if (o.y < -60 || o.y > H + 60) o.vy *= -1
      const pulse = Math.sin(t * 1.8 + o.phase) * 0.4 + 0.6
      ctx.globalAlpha = 0.07 * pulse
      const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.radius * 2.5)
      grad.addColorStop(0, o.hue === 42 ? '#ffd700' : '#ff2200')
      grad.addColorStop(0.5, o.hue === 42 ? '#b8860b' : '#8b0000')
      grad.addColorStop(1, 'transparent')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(o.x, o.y, o.radius * 2.5, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 0.18 * pulse
      ctx.strokeStyle = o.hue === 42 ? '#b8860b' : '#ff4400'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2)
      ctx.stroke()
    }

    // ── Shooting stars ──
    let stars = []
    function spawnStar() {
      stars.push({ x: Math.random() * W, y: Math.random() * H * 0.5, vx: 4 + Math.random() * 6, vy: 1 + Math.random() * 3, len: 60 + Math.random() * 80, alpha: 1 })
    }
    let starTimer = 0

    function draw() {
      ctx.fillStyle = 'rgba(0,0,8,0.18)'
      ctx.fillRect(0, 0, W, H)
      t += 0.01

      drawPerspectiveGrid()
      drawCircuits()

      // neural nodes with mouse parallax
      nodes.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x > W) p.x = 0; if (p.x < 0) p.x = W
        if (p.y > H) p.y = 0; if (p.y < 0) p.y = H
        const pulse = Math.sin(t * 3 + p.pulse) * 0.4 + 0.6
        ctx.globalAlpha = 0.4 * pulse
        ctx.fillStyle = p.type === 'ai' ? '#00ffcc' : '#b8860b'
        ctx.shadowColor = p.type === 'ai' ? '#00ffcc' : '#b8860b'
        ctx.shadowBlur = p.type === 'ai' ? 6 : 3
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.type === 'ai' ? p.size * 1.6 : p.size, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.shadowBlur = 0

      // connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 110) {
            ctx.globalAlpha = (1 - d / 110) * 0.08
            ctx.strokeStyle = nodes[i].type === 'ai' ? '#00ffcc' : '#b8860b'
            ctx.lineWidth = 0.5
            ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke()
          }
        }
      }

      orbs.forEach(drawOrb)
      satellites.forEach(drawSatellite)
      ufos.forEach(drawUFO)

      // shooting stars
      starTimer++
      if (starTimer > 80) { spawnStar(); starTimer = 0 }
      stars = stars.filter(s => s.alpha > 0)
      stars.forEach(s => {
        s.x += s.vx; s.y += s.vy; s.alpha -= 0.022
        ctx.globalAlpha = s.alpha
        const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 10, s.y - s.vy * 10)
        g.addColorStop(0, '#ffffff')
        g.addColorStop(1, 'transparent')
        ctx.strokeStyle = g
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(s.x - s.len * 0.6, s.y - s.len * 0.3)
        ctx.stroke()
      })

      drawShatter()

      ctx.globalAlpha = 1
      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas ref={canvasRef} style={{
      position: 'fixed', top: 0, left: 0,
      width: '100%', height: '100%',
      zIndex: 0, pointerEvents: 'none'
    }} />
  )
}
