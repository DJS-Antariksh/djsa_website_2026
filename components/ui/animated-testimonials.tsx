
"use client"

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { getImageLqip } from "@/lib/image-lqip"
import ImageLoadingOverlay from "@/components/ui/ImageLoadingOverlay"

type Slide = {
  src: string
  alt: string
}

const ROTATIONS = [-8, 6, -4, 9, -10, 5, -6, 8]

function TestimonialSlideImage({
  src,
  alt,
  highPriority,
}: {
  src: string
  alt: string
  highPriority: boolean
}) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [showPlaceholder, setShowPlaceholder] = useState(true)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const revealTimerRef = useRef<number | null>(null)
  const placeholder = getImageLqip(src)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0) {
      setIsLoaded(true)
      setShowPlaceholder(false)
      return
    }
    setIsLoaded(false)
    setShowPlaceholder(true)
    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current)
        revealTimerRef.current = null
      }
    }
  }, [src])

  const handleLoad = () => {
    setIsLoaded(true)

    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current)
    }

    revealTimerRef.current = window.setTimeout(() => {
      setShowPlaceholder(false)
      revealTimerRef.current = null
    }, 900)
  }

  const handleError = () => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current)
      revealTimerRef.current = null
    }
    setIsLoaded(true)
    setShowPlaceholder(false)
  }

  return (
    <div className="relative h-full w-full">
      {showPlaceholder && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl bg-white/5"
        >
          {placeholder && (
            <img
              src={placeholder}
              alt=""
              className="h-full w-full scale-105 object-cover blur-sm"
            />
          )}
          <ImageLoadingOverlay visible={!isLoaded} />
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        fetchPriority={highPriority ? "high" : "auto"}
        draggable={false}
        onLoad={handleLoad}
        onError={handleError}
        className={`image-reveal relative z-10 h-full w-full rounded-3xl object-cover object-center shadow-2xl ${isLoaded ? "image-reveal-loaded" : "image-reveal-loading"
          }`}
      />
    </div>
  )
}

export function AnimatedTestimonials({
  slides,
  children,
  autoplay = true,
  interval = 5000,
  outerClassName = "",
  gridClassName = "grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 md:items-stretch",
  imageStackClassName = "relative w-full aspect-[4/3] md:aspect-auto md:h-full",
  slideClassName = "absolute inset-0 origin-bottom",
  contentClassName = "flex flex-col justify-center",
  reducedMotion = false,
  renderSlideImage,
}: {
  slides: Slide[]
  children?: ReactNode
  autoplay?: boolean
  interval?: number
  outerClassName?: string
  gridClassName?: string
  imageStackClassName?: string
  slideClassName?: string
  contentClassName?: string
  reducedMotion?: boolean
  renderSlideImage?: (slide: Slide, index: number) => ReactNode
}) {
  const [active, setActive] = useState(0)

  const handleNext = useCallback(
    () => setActive((prev) => (prev + 1) % slides.length),
    [slides.length]
  )

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    if (!autoplay || slides.length <= 1) return

    const id = window.setInterval(handleNext, interval)
    return () => window.clearInterval(id)
  }, [autoplay, interval, handleNext, active, slides.length])

  const rotation = (index: number) =>
    ROTATIONS[index % ROTATIONS.length]

  return (
    <div className={outerClassName}>
      <div className={gridClassName}>
        <div className={imageStackClassName}>
          <div className="absolute inset-0">
            <AnimatePresence>
              {slides.map((slide, index) => {
                const isActive = index === active

                return (
                  <motion.div
                    key={slide.src}
                    initial={
                      reducedMotion
                        ? { opacity: 0 }
                        : {
                          opacity: 0,
                          scale: 0.9,
                          z: -100,
                          rotate: rotation(index),
                        }
                    }
                    animate={
                      reducedMotion
                        ? {
                          opacity: isActive ? 1 : 0,
                          zIndex: isActive ? 40 : slides.length + 2 - index,
                        }
                        : {
                          opacity: isActive ? 1 : 0.7,
                          scale: isActive ? 1 : 0.95,
                          z: isActive ? 0 : -100,
                          rotate: isActive ? 0 : rotation(index),
                          zIndex: isActive ? 40 : slides.length + 2 - index,
                          y: isActive ? [0, -80, 0] : 0,
                        }
                    }
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : {
                          opacity: 0,
                          scale: 0.9,
                          z: 100,
                          rotate: rotation(index),
                        }
                    }
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                      ease: "easeInOut",
                    }}
                    className={slideClassName}
                  >
                    {renderSlideImage ? (
                      renderSlideImage(slide, index)
                    ) : (
                      <TestimonialSlideImage
                        src={slide.src}
                        alt={slide.alt}
                        highPriority={index === 0}
                      />
                    )}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          <div className="absolute bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="group/button flex h-9 w-9 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/20 hover:bg-black/70 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:rotate-12" />
            </button>

            <button
              onClick={handleNext}
              aria-label="Next image"
              className="group/button flex h-9 w-9 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/20 hover:bg-black/70 transition-colors"
            >
              <ArrowRight className="h-5 w-5 text-foreground transition-transform duration-300 group-hover/button:-rotate-12" />
            </button>
          </div>
        </div>

        <div className={contentClassName}>{children}</div>
      </div>
    </div>
  )
}
