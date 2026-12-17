"use client"

import { useEffect, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { HyperspaceScene } from "@/components/HyperspaceTunnel"

interface HyperspaceLoaderProps {
  /** Above-the-fold image URLs to preload while the hyperspace tunnel plays. */
  images: string[]
  children: ReactNode
}

const MIN_DISPLAY_MS = 1200
const BOOST_MS = 550
const FADE_OUT_MS = 600

function preloadImage(url: string, highPriority = false) {
  return new Promise<void>((resolve) => {
    const img = new Image()
    if (highPriority) img.fetchPriority = "high"
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = url
  })
}

type LoaderPhase = "loading" | "boosting" | "revealed"

export default function HyperspaceLoader({ images, children }: HyperspaceLoaderProps) {
  const [phase, setPhase] = useState<LoaderPhase>("loading")
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches

  // Gate the reveal on only the shell, fonts, and above-the-fold images.
  // Everything below the fold loads lazily with LQIP placeholders.
  const imageKey = images.join("|")

  useEffect(() => {
    let cancelled = false
    let boostTimer: number | undefined
    const urls = imageKey ? imageKey.split("|") : []

    const minDelay = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MIN_DISPLAY_MS)
    })

    const fontsReady = document.fonts?.ready ?? Promise.resolve()
    // Prioritize the first image, preload the remaining hero images.
    const imagesReady = Promise.all(urls.map((url, index) => preloadImage(url, index === 0)))

    Promise.all([minDelay, imagesReady, fontsReady]).then(() => {
      if (cancelled) return
      setPhase("boosting")
      const reduced = !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      boostTimer = window.setTimeout(
        () => {
          if (!cancelled) setPhase("revealed")
        },
        reduced ? 0 : BOOST_MS,
      )
    })

    return () => {
      cancelled = true
      if (boostTimer !== undefined) window.clearTimeout(boostTimer)
    }
  }, [imageKey])

  const ready = phase === "revealed"

  // Prevent background scrolling while the tunnel is on screen.
  useEffect(() => {
    if (ready) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [ready])

  return (
    <>
      <AnimatePresence>
        {!ready && (
          <motion.div
            key="hyperspace-loader"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.25 : FADE_OUT_MS / 1000,
              ease: "easeInOut",
            }}
            className="fixed inset-0 z-[100] overflow-hidden bg-black"
            aria-hidden="true"
          >
            <HyperspaceScene boosting={phase === "boosting"} />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className={`transition-opacity duration-700 ease-out ${
          ready ? "opacity-100" : "pointer-events-none select-none opacity-0"
        }`}
        aria-hidden={!ready}
      >
        {children}
      </div>
    </>
  )
}
