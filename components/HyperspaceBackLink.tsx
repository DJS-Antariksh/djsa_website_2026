"use client"

import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { HyperspaceScene } from "@/components/HyperspaceTunnel"

const EXIT_BOOST_MS = 550
const FADE_OUT_MS = 400

interface HyperspaceBackLinkProps {
  href?: string
  className?: string
  children: ReactNode
}

/**
 * Link that plays a boosting hyperspace tunnel over the current page before
 * navigating away. The home page continues the tunnel until it is ready.
 */
export default function HyperspaceBackLink({
  href = "/",
  className,
  children,
}: HyperspaceBackLinkProps) {
  const router = useRouter()
  const [leaving, setLeaving] = useState(false)
  const timerRef = useRef<number | null>(null)
  const prefetchedRef = useRef(false)

  const prefetchRoute = () => {
    if (prefetchedRef.current) return
    prefetchedRef.current = true
    router.prefetch(href)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [leaving])

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    event.preventDefault()
    if (leaving) return

    setLeaving(true)
    timerRef.current = window.setTimeout(() => {
      router.push(href)
    }, EXIT_BOOST_MS)
  }

  return (
    <>
      <a
        href={href}
        onClick={handleClick}
        onMouseEnter={prefetchRoute}
        onFocus={prefetchRoute}
        onTouchStart={prefetchRoute}
        className={className}
        aria-disabled={leaving}
      >
        {children}
      </a>

      <AnimatePresence>
        {leaving && (
          <motion.div
            key="hyperspace-exit"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: FADE_OUT_MS / 1000, ease: "easeInOut" }}
            className="fixed inset-0 z-[120] overflow-hidden bg-black"
            aria-hidden="true"
          >
            <HyperspaceScene boosting />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
