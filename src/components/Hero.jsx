import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let stars = []
    let shootingStars = []
    let nebulae = []
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const initStars = () => {
      stars = []
      const count = Math.min(Math.floor(canvas.width * canvas.height / 3000), 500)
      for (let i = 0; i < count; i++) {
        const colorRand = Math.random()
        let color
        if (colorRand < 0.35) color = '255, 255, 255'
        else if (colorRand < 0.5) color = '200, 230, 255'
        else if (colorRand < 0.65) color = '0, 240, 255'
        else if (colorRand < 0.78) color = '180, 200, 255'
        else if (colorRand < 0.9) color = '140, 0, 255'
        else color = '176, 0, 255'

        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 2 + 0.3,
          baseAlpha: Math.random() * 0.7 + 0.2,
          twinkleSpeed: Math.random() * 0.03 + 0.005,
          twinkleOffset: Math.random() * Math.PI * 2,
          color,
        })
      }
    }

    const initNebulae = () => {
    nebulae = [
      { x: 0.15, y: 0.3, rx: 300, ry: 200, color: '0, 240, 255', alpha: 0.015, angle: 0, speed: 0.0002 },
      { x: 0.8, y: 0.2, rx: 250, ry: 180, color: '140, 0, 255', alpha: 0.018, angle: 1, speed: -0.0003 },
      { x: 0.5, y: 0.85, rx: 350, ry: 150, color: '176, 0, 255', alpha: 0.012, angle: 2, speed: 0.00015 },
      { x: 0.3, y: 0.7, rx: 200, ry: 300, color: '0, 180, 255', alpha: 0.01, angle: 3, speed: -0.0002 },
    ]
    }

    const spawnShootingStar = () => {
      if (shootingStars.length > 2) return
      shootingStars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        vx: 3 + Math.random() * 4,
        vy: 1.5 + Math.random() * 2,
        life: 1,
        decay: 0.015 + Math.random() * 0.01,
        length: 40 + Math.random() * 60,
      })
    }

  const drawSun = (cx, cy, t) => {
    const pulseR = Math.sin(t * 0.8) * 5

    const corona4 = ctx.createRadialGradient(cx, cy, 0, cx, cy, 250 + pulseR * 2)
    corona4.addColorStop(0, 'rgba(140, 0, 255, 0.02)')
    corona4.addColorStop(1, 'rgba(140, 0, 255, 0)')
    ctx.fillStyle = corona4
    ctx.beginPath()
    ctx.arc(cx, cy, 250 + pulseR * 2, 0, Math.PI * 2)
    ctx.fill()

    const corona3 = ctx.createRadialGradient(cx, cy, 0, cx, cy, 180 + pulseR)
    corona3.addColorStop(0, 'rgba(0, 180, 255, 0.05)')
    corona3.addColorStop(0.5, 'rgba(0, 240, 255, 0.02)')
    corona3.addColorStop(1, 'rgba(0, 180, 255, 0)')
    ctx.fillStyle = corona3
    ctx.beginPath()
    ctx.arc(cx, cy, 180 + pulseR, 0, Math.PI * 2)
    ctx.fill()

    const corona2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120 + pulseR * 0.5)
    corona2.addColorStop(0, 'rgba(0, 240, 255, 0.1)')
    corona2.addColorStop(0.4, 'rgba(0, 180, 255, 0.05)')
    corona2.addColorStop(1, 'rgba(0, 240, 255, 0)')
    ctx.fillStyle = corona2
    ctx.beginPath()
    ctx.arc(cx, cy, 120 + pulseR * 0.5, 0, Math.PI * 2)
    ctx.fill()

    const rayCount = 12
    for (let i = 0; i < rayCount; i++) {
      const angle = (i / rayCount) * Math.PI * 2 + t * 0.15
      const rayLen = 90 + Math.sin(t * 1.2 + i * 1.5) * 30 + pulseR * 2
      const rayWidth = 8 + Math.sin(t * 0.9 + i) * 3

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(angle)

      const rayGrad = ctx.createLinearGradient(30, 0, rayLen, 0)
      rayGrad.addColorStop(0, 'rgba(0, 240, 255, 0.08)')
      rayGrad.addColorStop(0.5, 'rgba(140, 0, 255, 0.03)')
      rayGrad.addColorStop(1, 'rgba(0, 180, 255, 0)')

      ctx.fillStyle = rayGrad
      ctx.beginPath()
      ctx.moveTo(30, -rayWidth / 2)
      ctx.lineTo(rayLen, 0)
      ctx.lineTo(30, rayWidth / 2)
      ctx.closePath()
      ctx.fill()

      ctx.restore()
    }

    const secondaryRays = 24
    for (let i = 0; i < secondaryRays; i++) {
      const angle = (i / secondaryRays) * Math.PI * 2 - t * 0.08
      const rayLen = 50 + Math.sin(t * 1.5 + i * 2.3) * 15
      const rayWidth = 2

      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(angle)

      ctx.strokeStyle = `rgba(0, 240, 255, ${0.03 + Math.sin(t + i) * 0.015})`
      ctx.lineWidth = rayWidth
      ctx.beginPath()
      ctx.moveTo(25, 0)
      ctx.lineTo(rayLen, 0)
      ctx.stroke()

      ctx.restore()
    }

    const innerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60)
    innerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.15)')
    innerGlow.addColorStop(0.2, 'rgba(0, 240, 255, 0.2)')
    innerGlow.addColorStop(0.5, 'rgba(0, 180, 255, 0.08)')
    innerGlow.addColorStop(1, 'rgba(100, 0, 200, 0)')
    ctx.fillStyle = innerGlow
    ctx.beginPath()
    ctx.arc(cx, cy, 60, 0, Math.PI * 2)
    ctx.fill()

    const midGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30)
    midGlow.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
    midGlow.addColorStop(0.3, 'rgba(180, 220, 255, 0.6)')
    midGlow.addColorStop(0.6, 'rgba(0, 180, 255, 0.3)')
    midGlow.addColorStop(1, 'rgba(100, 0, 200, 0)')
    ctx.fillStyle = midGlow
    ctx.beginPath()
    ctx.arc(cx, cy, 30, 0, Math.PI * 2)
    ctx.fill()

    const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 14)
    core.addColorStop(0, 'rgba(255, 255, 255, 1)')
    core.addColorStop(0.5, 'rgba(200, 230, 255, 0.8)')
    core.addColorStop(1, 'rgba(0, 240, 255, 0.3)')
    ctx.fillStyle = core
    ctx.beginPath()
    ctx.arc(cx, cy, 14, 0, Math.PI * 2)
    ctx.fill()
  }

    const animate = () => {
      time += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const bgGrad = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.7
      )
      bgGrad.addColorStop(0, '#0a0a1a')
      bgGrad.addColorStop(0.5, '#060612')
      bgGrad.addColorStop(1, '#020208')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      nebulae.forEach(n => {
        n.angle += n.speed
        const nx = n.x * canvas.width + Math.sin(n.angle) * 50
        const ny = n.y * canvas.height + Math.cos(n.angle * 0.7) * 30

        ctx.save()
        ctx.translate(nx, ny)
        ctx.scale(n.rx / 100, n.ry / 100)
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 100)
        grad.addColorStop(0, `rgba(${n.color}, ${n.alpha * 1.5})`)
        grad.addColorStop(0.5, `rgba(${n.color}, ${n.alpha * 0.5})`)
        grad.addColorStop(1, `rgba(${n.color}, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(0, 0, 100, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      drawSun(canvas.width / 2, canvas.height / 2, time)

      stars.forEach(s => {
        const twinkle = Math.sin(time * s.twinkleSpeed * 60 + s.twinkleOffset)
        const alpha = s.baseAlpha * (0.6 + twinkle * 0.4)

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`
        ctx.fill()

        if (s.r > 1.5 && alpha > 0.5) {
          const glowR = s.r * 3
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowR)
          glow.addColorStop(0, `rgba(${s.color}, ${alpha * 0.3})`)
          glow.addColorStop(1, `rgba(${s.color}, 0)`)
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(s.x, s.y, glowR, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      if (Math.random() < 0.005) spawnShootingStar()

      shootingStars = shootingStars.filter(ss => {
        ss.x += ss.vx
        ss.y += ss.vy
        ss.life -= ss.decay

        if (ss.life <= 0) return false

        const tailX = ss.x - (ss.vx / Math.sqrt(ss.vx * ss.vx + ss.vy * ss.vy)) * ss.length
        const tailY = ss.y - (ss.vy / Math.sqrt(ss.vx * ss.vx + ss.vy * ss.vy)) * ss.length

        const grad = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y)
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)')
        grad.addColorStop(0.7, `rgba(255, 220, 150, ${ss.life * 0.5})`)
        grad.addColorStop(1, `rgba(255, 255, 255, ${ss.life * 0.9})`)

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(ss.x, ss.y)
        ctx.stroke()

    const headGlow = ctx.createRadialGradient(ss.x, ss.y, 0, ss.x, ss.y, 4)
      headGlow.addColorStop(0, `rgba(255, 255, 255, ${ss.life * 0.8})`)
      headGlow.addColorStop(1, 'rgba(0, 240, 255, 0)')
        ctx.fillStyle = headGlow
        ctx.beginPath()
        ctx.arc(ss.x, ss.y, 4, 0, Math.PI * 2)
        ctx.fill()

        return true
      })

      animId = requestAnimationFrame(animate)
    }

    resize()
    initStars()
    initNebulae()
    animate()

    const handleResize = () => { resize(); initStars(); initNebulae() }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const scrollToEcosystem = () => {
    document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero__canvas" />

      <div className="hero__sun-halo" />

      <div className="hero__content">
        <h1 className="hero__title">
          <span className="hero__title-line">The Blockchain</span>
          <span className="hero__title-line hero__title-gradient">That Evolves</span>
        </h1>

        <p className="hero__subtitle">
          NFX Chain is a quantum-resistant, AI-driven blockchain with evolutionary
          virtual islands, Hypernode guardians, and a self-adapting economy.
        </p>

        <div className="hero__actions">
          <a href="#ecosystem" className="hero__btn hero__btn--primary" onClick={e => { e.preventDefault(); scrollToEcosystem() }}>
            <span>Explore Ecosystem</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>

        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">1B</span>
            <span className="hero__stat-label">Max Supply</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">8</span>
            <span className="hero__stat-label">Decimals</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">SHA-3</span>
            <span className="hero__stat-label">Quantum Safe</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">PoES</span>
            <span className="hero__stat-label">Consensus</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
      </div>
    </section>
  )
}
