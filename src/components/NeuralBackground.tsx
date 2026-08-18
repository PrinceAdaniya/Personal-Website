import { useEffect, useRef } from "react"

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  phase: number
  speed: number
}

interface Pulse {
  from: number
  to: number
  progress: number
  speed: number
}

const NODE_COUNT = 55
const LINK_DIST = 170
const PULSE_SPAWN_CHANCE = 0.03

export default function NeuralBackground() {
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
    let nodes: Node[] = []
    let pulses: Pulse[] = []
    let animationId = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const initNodes = () => {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      }))
      pulses = []
    }

    resize()
    initNodes()

    const drawFrame = (t: number) => {
      // bright base blending light red and light cyan, instead of near-black
      const bg = ctx.createRadialGradient(
        width * 0.3,
        height * 0.25,
        0,
        width * 0.7,
        height * 0.85,
        Math.max(width, height) * 0.95
      )
      bg.addColorStop(0, "#5c2038")
      bg.addColorStop(0.55, "#233f56")
      bg.addColorStop(1, "#124a56")
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > width) n.vx *= -1
        if (n.y < 0 || n.y > height) n.vy *= -1
      }

      // connective branches — cool blue-grey, like the backdrop's dendrites
      const edges: Array<[number, number, number]> = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < LINK_DIST) {
            edges.push([i, j, dist])
            const alpha = (1 - dist / LINK_DIST) * 0.3
            ctx.strokeStyle = `rgba(120, 210, 230, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // spawn new pulses along existing edges
      if (!reduceMotion && edges.length && Math.random() < PULSE_SPAWN_CHANCE) {
        const [from, to] = edges[Math.floor(Math.random() * edges.length)]
        pulses.push({
          from: Math.random() < 0.5 ? from : to,
          to: Math.random() < 0.5 ? to : from,
          progress: 0,
          speed: 0.012 + Math.random() * 0.014,
        })
      }

      // advance + draw pulses traveling neuron-to-neuron
      pulses = pulses.filter((p) => p.progress < 1)
      for (const p of pulses) {
        p.progress += p.speed
        const a = nodes[p.from]
        const b = nodes[p.to]
        if (!a || !b) continue
        const x = a.x + (b.x - a.x) * p.progress
        const y = a.y + (b.y - a.y) * p.progress
        const fade = Math.sin(Math.PI * p.progress)
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 7)
        grad.addColorStop(0, `rgba(255, 130, 245, ${0.95 * fade})`)
        grad.addColorStop(1, "rgba(217, 27, 178, 0)")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, Math.PI * 2)
        ctx.fill()
      }

      // glowing neuron bodies — bright orange, sized up
      for (const n of nodes) {
        const blink = 0.35 + 0.35 * Math.sin(t * 0.001 * n.speed + n.phase)
        const radius = 2.2 + blink * 2.2
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius * 4)
        grad.addColorStop(0, `rgba(255, 178, 110, ${0.6 + blink * 0.4})`)
        grad.addColorStop(1, "rgba(230, 75, 40, 0)")
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(n.x, n.y, radius * 4, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduceMotion) {
        animationId = requestAnimationFrame(drawFrame)
      }
    }

    if (reduceMotion) {
      drawFrame(0)
    } else {
      animationId = requestAnimationFrame(drawFrame)
    }

    const onResize = () => {
      resize()
      initNodes()
      if (reduceMotion) drawFrame(0)
    }
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full bg-metal-950"
    />
  )
}
