import { useState, useEffect, useRef } from 'react'
import useInView from '../hooks/useInView'
import './Islands.css'

export default function Islands() {
  const [ref, isInView] = useInView({ threshold: 0.1 })
  const [activeLevel, setActiveLevel] = useState(0)
  const [morphProgress, setMorphProgress] = useState(0)
  const canvasRef = useRef(null)
  const animRef = useRef(null)
  const prevLevelRef = useRef(0)
  const morphRef = useRef({ from: 0, to: 0, progress: 1 })

  const levels = [
    { size: 8, label: '8 x 8', desc: 'Genesis terrain', color: '#00f0ff', accent: '#0080ff' },
    { size: 16, label: '16 x 16', desc: 'First evolution', color: '#0080ff', accent: '#4000ff' },
    { size: 32, label: '32 x 32', desc: 'Expanding island', color: '#4000ff', accent: '#8000ff' },
    { size: 64, label: '64 x 64', desc: 'Thriving world', color: '#8000ff', accent: '#b000ff' },
    { size: 128, label: '128 x 128', desc: 'Infinite expansion', color: '#b000ff', accent: '#00f0ff' },
  ]

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setActiveLevel(prev => (prev + 1) % levels.length)
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [isInView])

  useEffect(() => {
    morphRef.current = { from: prevLevelRef.current, to: activeLevel, progress: 0 }
    prevLevelRef.current = activeLevel

    const startTime = performance.now()
    const duration = 600

    const tick = (now) => {
      const elapsed = now - startTime
      const t = Math.min(elapsed / duration, 1)
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setMorphProgress(ease)
      morphRef.current.progress = ease
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [activeLevel])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !isInView) return
    const ctx = canvas.getContext('2d')
    const W = 400
    const H = 400
    canvas.width = W * 2
    canvas.height = H * 2
    ctx.scale(2, 2)

    const cx = W / 2
    const cy = H / 2
    let time = 0

    const hexToRgb = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      return { r, g, b }
    }

    const lerp = (a, b, t) => a + (b - a) * t
    const lerpColor = (c1, c2, t) => ({
      r: Math.round(lerp(c1.r, c2.r, t)),
      g: Math.round(lerp(c1.g, c2.g, t)),
      b: Math.round(lerp(c1.b, c2.b, t)),
    })

    const draw = () => {
      time += 0.016
      ctx.clearRect(0, 0, W, H)

      const morph = morphRef.current
      const fromLevel = levels[morph.from]
      const toLevel = levels[morph.to]
      const mp = morph.progress

      const currentColor = lerpColor(hexToRgb(fromLevel.color), hexToRgb(toLevel.color), mp)
      const currentAccent = lerpColor(hexToRgb(fromLevel.accent), hexToRgb(toLevel.accent), mp)
      const currentSize = lerp(fromLevel.size, toLevel.size, mp)
      const cellSize = Math.max(W / currentSize, 1.5)

      const gridGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.55)
      gridGrad.addColorStop(0, `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, 0.15)`)
      gridGrad.addColorStop(0.6, `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, 0.06)`)
      gridGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = gridGrad
      ctx.fillRect(0, 0, W, H)

      const gridCount = Math.ceil(W / cellSize)
      const offsetX = (W - gridCount * cellSize) / 2
      const offsetY = (H - gridCount * cellSize) / 2

      for (let gx = 0; gx < gridCount; gx++) {
        for (let gy = 0; gy < gridCount; gy++) {
          const px = offsetX + gx * cellSize
          const py = offsetY + gy * cellSize
          const dx = (px + cellSize / 2) - cx
          const dy = (py + cellSize / 2) - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          const maxR = W * 0.45
          if (dist > maxR) continue

          const wave1 = Math.sin(dist * 0.04 + time * 1.5) * 0.3
          const wave2 = Math.sin(gx * 0.15 + gy * 0.15 + time * 0.8) * 0.15
          const distFade = 1 - (dist / maxR)
          const activity = distFade * (0.4 + wave1 + wave2)

          const mixed = lerpColor(currentColor, currentAccent, (Math.sin(gx * 0.2 + gy * 0.3 + time) + 1) / 2)
          const alpha = Math.max(0, Math.min(1, activity * 0.7))

          ctx.fillStyle = `rgba(${mixed.r}, ${mixed.g}, ${mixed.b}, ${alpha})`

          if (cellSize > 6) {
            const gap = 1
            ctx.fillRect(px + gap / 2, py + gap / 2, cellSize - gap, cellSize - gap)
          } else {
            ctx.fillRect(px, py, cellSize, cellSize)
          }

          if (cellSize > 12 && alpha > 0.3) {
            const innerAlpha = alpha * 0.4
            const innerSize = cellSize * 0.4
            const innerOff = (cellSize - innerSize) / 2
            ctx.fillStyle = `rgba(${currentAccent.r}, ${currentAccent.g}, ${currentAccent.b}, ${innerAlpha})`
            ctx.fillRect(px + innerOff, py + innerOff, innerSize, innerSize)
          }
        }
      }

      if (cellSize > 4) {
        ctx.strokeStyle = `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, 0.08)`
        ctx.lineWidth = 0.5
        for (let gx = 0; gx <= gridCount; gx++) {
          const px = offsetX + gx * cellSize
          ctx.beginPath()
          ctx.moveTo(px, offsetY)
          ctx.lineTo(px, offsetY + gridCount * cellSize)
          ctx.stroke()
          const py = offsetY + gx * cellSize
          ctx.beginPath()
          ctx.moveTo(offsetX, py)
          ctx.lineTo(offsetX + gridCount * cellSize, py)
          ctx.stroke()
        }
      }

      const coreR = 50 + Math.sin(time * 0.6) * 8
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR)
      coreGrad.addColorStop(0, `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, 0.25)`)
      coreGrad.addColorStop(0.4, `rgba(${currentAccent.r}, ${currentAccent.g}, ${currentAccent.b}, 0.1)`)
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = coreGrad
      ctx.beginPath()
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2)
      ctx.fill()

      const innerCore = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12)
      innerCore.addColorStop(0, `rgba(255, 255, 255, ${0.4 + Math.sin(time * 2) * 0.15})`)
      innerCore.addColorStop(0.5, `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, 0.3)`)
      innerCore.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = innerCore
      ctx.beginPath()
      ctx.arc(cx, cy, 12, 0, Math.PI * 2)
      ctx.fill()

      const particleCount = 20 + Math.floor(currentSize * 0.3)
      for (let i = 0; i < particleCount; i++) {
        const seed = i * 137.508
        const angle = (seed % (Math.PI * 2)) + time * (0.1 + (i % 3) * 0.05)
        const orbitR = 40 + (i / particleCount) * (W * 0.35)
        const wobble = Math.sin(time * 1.5 + seed) * 8
        const px = cx + Math.cos(angle) * (orbitR + wobble)
        const py = cy + Math.sin(angle) * (orbitR + wobble) * 0.75
        const pSize = 1 + Math.sin(time * 2 + seed) * 0.5
        const pAlpha = 0.2 + Math.sin(time * 3 + seed * 0.5) * 0.15

        const pColor = i % 3 === 0 ? currentAccent : currentColor
        ctx.fillStyle = `rgba(${pColor.r}, ${pColor.g}, ${pColor.b}, ${pAlpha})`
        ctx.beginPath()
        ctx.arc(px, py, pSize, 0, Math.PI * 2)
        ctx.fill()
      }

      const orbitRings = 3
      for (let r = 0; r < orbitRings; r++) {
        const ringR = 60 + r * 50 + Math.sin(time * 0.5 + r) * 5
        const ringAlpha = 0.03 + Math.sin(time + r * 2) * 0.015
        ctx.strokeStyle = `rgba(${currentColor.r}, ${currentColor.g}, ${currentColor.b}, ${ringAlpha})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(cx, cy, ringR, ringR * 0.75, Math.PI * 0.05 * r, 0, Math.PI * 2)
        ctx.stroke()
      }

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [isInView])

  const lots = [
    { size: '1x1', use: 'Micro space', price: '50 NFXT/mo' },
    { size: '2x2', use: 'Small dApp space', price: '180 NFXT/mo' },
    { size: '3x3', use: 'Medium world zone', price: '400 NFXT/mo' },
    { size: '4x4', use: 'Full sub-island', price: '700 NFXT/mo' },
  ]

  return (
    <section className="islands" id="islands" ref={ref}>
      <div className="islands__cosmic-bg" />
      <div className="islands__container">
        <div className={`islands__header ${isInView ? 'islands__header--visible' : ''}`}>
          <h2 className="islands__title">Virtual Worlds That Evolve</h2>
          <p className="islands__desc">
            Each NFX Island is an expansive, living virtual space that grows organically and infinitely
            based on activity. Subdivide, rent, and create entire worlds within your island — the expansion has no limit.
          </p>
        </div>

        <div className="islands__content">
          <div className={`islands__visual ${isInView ? 'islands__visual--visible' : ''}`}>
            <div className="islands__canvas-wrap">
              <canvas ref={canvasRef} className="islands__canvas" />
              <div className="islands__canvas-ring" />
              <div className="islands__canvas-ring islands__canvas-ring--2" />
              <div className="islands__canvas-ring islands__canvas-ring--3" />
            </div>

            <div className="islands__levels">
              {levels.map((l, i) => (
                <button
                  key={i}
                  className={`islands__level ${activeLevel === i ? 'islands__level--active' : ''}`}
                  onClick={() => setActiveLevel(i)}
                >
                  <span className="islands__level-dot" style={{ background: l.color }} />
                  <span className="islands__level-label">{l.label}</span>
                  <span className="islands__level-desc">{l.desc}</span>
                  {activeLevel === i && (
                    <span className="islands__level-bar" style={{ background: `linear-gradient(90deg, ${l.color}, ${l.accent})` }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className={`islands__info ${isInView ? 'islands__info--visible' : ''}`}>
            <div className="islands__info-block">
              <h3 className="islands__info-title">Evolution Mechanics</h3>
              <p className="islands__info-text">
                Islands start at 8x8 and double in size infinitely based on real activity within
                the terrain. There is no upper limit — the island keeps growing as long as there is engagement.
                The AI monitors activity and triggers evolution when
                the island reaches sufficient density of interactions.
              </p>
            </div>

            <div className="islands__info-block">
              <h3 className="islands__info-title">Rentable Lots</h3>
              <div className="islands__lots">
                {lots.map((lot, i) => (
                  <div key={i} className="islands__lot">
                    <span className="islands__lot-size">{lot.size}</span>
                    <span className="islands__lot-use">{lot.use}</span>
                    <span className="islands__lot-price">{lot.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="islands__info-block">
              <h3 className="islands__info-title">Economy & Rules</h3>
              <ul className="islands__rules">
                <li><span className="islands__rules-icon">&#x2B22;</span> Creation fee: 1,000 NFXT</li>
                <li><span className="islands__rules-icon">&#x2B22;</span> Sale fee: 2% of transaction</li>
                <li><span className="islands__rules-icon">&#x2B22;</span> Rental fee: 5% of rent amount</li>
                <li><span className="islands__rules-icon">&#x2B22;</span> No sub-renting allowed</li>
                <li><span className="islands__rules-icon">&#x2B22;</span> Default = space reverts to owner</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
