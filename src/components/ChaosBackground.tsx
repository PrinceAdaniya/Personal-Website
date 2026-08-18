import { useEffect, useRef } from "react"

interface ChaosNode {
  x: number
  y: number
  vx: number
  vy: number
  hue: string
  life: number
  maxLife: number
}

interface Burst {
  x: number
  y: number
  particles: { angle: number; dist: number; speed: number; hue: string }[]
  life: number
}

const HUES = ["255, 130, 245", "120, 230, 255", "180, 255, 120", "255, 178, 90", "255, 90, 120"]
const NODE_COUNT = 46
const LINK_DIST = 150

function randomHue() {
  return HUES[Math.floor(Math.random() * HUES.length)]
}

export default function ChaosBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let nodes: ChaosNode[] = []
    let bursts: Burst[] = []
    let animationId = 0

    const spawnNode = (): ChaosNode => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      hue: randomHue(),
      life: 0,
      maxLife: 200 + Math.random() * 300,
    })

    const spawnBurst = (): Burst => {
      const particles = Array.from({ length: 10 + Math.floor(Math.random() * 10) }, () => ({
        angle: Math.random() * Math.PI * 2,
        dist: 0,
        speed: 0.6 + Math.random() * 1.6,
        hue: randomHue(),
      }))
      return { x: Math.random() * width, y: Math.random() * height, particles, life: 0 }
    }

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.parentElement?.clientHeight || window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const init = () => {
      nodes = Array.from({ length: NODE_COUNT }, spawnNode)
      bursts = []
    }

    resize()
    init()

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        n.life += 1
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }
      // nodes appearing/disappearing out of nowhere
      nodes = nodes.filter((n) => n.life < n.maxLife)
      while (nodes.length < NODE_COUNT) nodes.push(spawnNode())

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.25
            ctx.strokeStyle = `rgba(${a.hue}, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        const lifeFrac = n.life / n.maxLife
        const fade = Math.sin(Math.PI * lifeFrac)
        const radius = 5 + fade * 6
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius)
        grad.addColorStop(0, `rgba(${n.hue}, ${0.7 * fade})`)
        grad.addColorStop(1, `rgba(${n.hue}, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // random glitter bursts
      if (!reduceMotion && Math.random() < 0.02) bursts.push(spawnBurst())
      bursts = bursts.filter((b) => b.life < 40)
      for (const b of bursts) {
        b.life += 1
        for (const p of b.particles) {
          p.dist += p.speed
          const x = b.x + Math.cos(p.angle) * p.dist
          const y = b.y + Math.sin(p.angle) * p.dist
          const fade = 1 - b.life / 40
          ctx.fillStyle = `rgba(${p.hue}, ${Math.max(fade, 0)})`
          ctx.beginPath()
          ctx.arc(x, y, 1.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reduceMotion) animationId = requestAnimationFrame(drawFrame)
    }

    if (reduceMotion) drawFrame()
    else animationId = requestAnimationFrame(drawFrame)

    const onResize = () => {
      resize()
      init()
      if (reduceMotion) drawFrame()
    }
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
  )
}
