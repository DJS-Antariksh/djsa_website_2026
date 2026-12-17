"use client"

import { useEffect, useRef } from "react"

interface HyperspaceCanvasProps {
  /** When true, the tunnel smoothly accelerates into hyperspace. */
  boosting?: boolean
}

export function HyperspaceCanvas({ boosting = false }: HyperspaceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const boostRef = useRef(boosting)

  useEffect(() => {
    boostRef.current = boosting
  }, [boosting])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    if (prefersReducedMotion) return

    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const colors = [
      "255, 255, 255",
      "255, 253, 230",
      "140, 220, 255",
      "170, 190, 255",
      "210, 170, 255",
    ]

    interface Star {
      x: number
      y: number
      z: number
      color: string
      size: number
    }

    let stars: Star[] = []

    const spawnStar = (initial = false): Star => {
      const color = colors[Math.floor(Math.random() * colors.length)]
      return {
        x: (Math.random() - 0.5) * width * 2,
        y: (Math.random() - 0.5) * height * 2,
        z: initial ? Math.random() * width + 1 : width,
        color,
        size: 0.6 + Math.random() * 1.9,
      }
    }

    const initStars = () => {
      const count = width < 768 ? 520 : 950
      stars = Array.from({ length: count }, () => spawnStar(true))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initStars()
    }

    resize()
    window.addEventListener("resize", resize)

    let animationFrameId = 0
    let lastTime = performance.now()
    const startTime = lastTime
    const FOV = 300
    let boostLevel = 0

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const elapsed = (now - startTime) / 1000

      // Cruise speed baseline, easing in shortly after mount.
      const ramp = Math.min(1, elapsed / 1.1)
      const easedRamp = 1 - Math.pow(1 - ramp, 3)
      const baseSpeed = width * (0.38 + 1.05 * easedRamp)

      // Smoothly ramp toward the boosted end-of-loading speed.
      const targetBoost = boostRef.current ? 1 : 0
      boostLevel += (targetBoost - boostLevel) * Math.min(1, dt * 3.6)

      const speed = baseSpeed * (1 + boostLevel * 3.2) * dt

      ctx.fillStyle = "#000000"
      ctx.fillRect(0, 0, width, height)

      const centerX = width / 2
      const centerY = height / 2

      // Soft tunnel core glow (brightens slightly while boosting)
      const glowRadius = Math.min(width, height) * 0.55
      const glow = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowRadius)
      glow.addColorStop(0, `rgba(120, 180, 255, ${0.20 + boostLevel * 0.14})`)
      glow.addColorStop(0.35, `rgba(90, 90, 220, ${0.08 + boostLevel * 0.06})`)
      glow.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      // Slow swirl so the star lines form a tunnel
      const angle = elapsed * 0.22
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)

      ctx.lineCap = "round"

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i]
        const prevZ = star.z
        star.z -= speed

        if (star.z < 1) {
          stars[i] = spawnStar()
          continue
        }

        const rx = star.x * cos - star.y * sin
        const ry = star.x * sin + star.y * cos

        const scale = FOV / star.z
        const prevScale = FOV / prevZ

        const x2d = rx * scale + centerX
        const y2d = ry * scale + centerY
        const px2d = rx * prevScale + centerX
        const py2d = ry * prevScale + centerY

        if (x2d < -80 || x2d > width + 80 || y2d < -80 || y2d > height + 80) {
          continue
        }

        const depth = 1 - star.z / width
        const alpha = Math.min(1, Math.max(0.08, depth * (1.25 + boostLevel * 0.25)))

        ctx.strokeStyle = `rgba(${star.color}, ${alpha})`
        ctx.lineWidth = Math.max(0.5, scale * star.size * 0.9)
        ctx.beginPath()
        ctx.moveTo(px2d, py2d)
        ctx.lineTo(x2d, y2d)
        ctx.stroke()
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    animationFrameId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full bg-black"
    />
  )
}

/** Full visual scene (canvas + vignette) for a hyperspace overlay. */
export function HyperspaceScene({ boosting = false }: HyperspaceCanvasProps) {
  return (
    <>
      <HyperspaceCanvas boosting={boosting} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.75)_100%)]" />
    </>
  )
}
