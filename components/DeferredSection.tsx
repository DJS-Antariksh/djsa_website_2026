"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type DeferredSectionProps = {
  id?: string
  minHeight?: string
  children: ReactNode
}

/**
 * Keeps a below-the-fold section out of the initial render until it is within
 * roughly one screen of the viewport. The placeholder reserves space (and keeps
 * the section id so anchor links still work) so mounting the real section does
 * not jump the page.
 */
export default function DeferredSection({
  id,
  minHeight = "100vh",
  children,
}: DeferredSectionProps) {
  const [mounted, setMounted] = useState(false)
  const placeholderRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (mounted) return

    const el = placeholderRef.current
    if (!el) return

    const margin = 600
    let frame = 0

    const check = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + margin && rect.bottom > -margin) {
        setMounted(true)
      }
    }

    // Measure one frame after the placeholder stack has been laid out. Scroll
    // then drives the next checks. Deliberately not using IntersectionObserver
    // here: mounting a section changes the layout, and the observer immediately
    // re-fires for everything below, mounting the whole page in one cascade.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }

    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [mounted])

  return (
    <section
      ref={placeholderRef}
      id={id}
      style={{ minHeight }}
    >
      {mounted ? children : null}
    </section>
  )
}
