"use client"

import { useRef } from "react"
import dynamic from "next/dynamic"
import FuturisticCard from "@/components/ui/FuturisticCard"
import { roverData } from "@/data/site-data"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import FleetLinkButton from "@/components/ui/FleetLinkButton"

const ModelViewer = dynamic(() => import("@/components/three").then((m) => m.ModelViewer), { ssr: false })

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function OurRover() {
  // Only the latest rover is loaded here; the button below it links to the rovers fleet page for the rest
  const containerRef = useRef<HTMLDivElement>(null)

  // Section Element Refs
  const titleRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const centerColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)

  const currentRover = roverData[0]

  // Initial Entry Animation
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      }
    })

    tl.from(titleRef.current, { y: 30, opacity: 0, duration: 0.8, ease: "power2.out" })
      .from(leftColRef.current, { x: -50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
      .from(centerColRef.current, { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.6")
      .from(rightColRef.current, { x: 50, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.6")
  }, { scope: containerRef })

  return (
    <section ref={containerRef} id="rover" className="relative min-h-screen py-12 md:py-20 flex items-center px-4 md:px-8 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 stars-bg opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

      <div className="relative max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-6">
          <h2
            className="text-2xl md:text-4xl font-display font-bold mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Latest Rover Iteration
          </h2>
          <div className="mt-1 h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent" />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,500px)_300px] lg:justify-center gap-8 lg:gap-10 items-center">
          {/* Left Specs */}
          <div ref={leftColRef} className="space-y-2 h-full flex flex-col justify-center order-2 lg:order-1">
            <div className="w-full">
              <FuturisticCard borderColor="rgba(6, 182, 212, 0.3)" gridOpacity="opacity-20">
                <div className="flex flex-col space-y-4 p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 font-display tracking-wide">
                    System Specs
                  </h3>
                  <ul className="space-y-4">
                    {currentRover.leftSpecs.map((spec, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/80 mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                        <span className="leading-relaxed">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FuturisticCard>
            </div>
          </div>
          {/* Center - 3D Rover Viewer */}
          <div ref={centerColRef} className="relative aspect-square w-full max-w-[500px] lg:max-h-[500px] mx-auto order-1 lg:order-2">


            {/* Rover Viewer (lower layer) */}
            <div className="relative aspect-square w-full max-w-[500px] mx-auto">
              {/* 1. Glass Background (Lowest) */}
              <div className="absolute inset-0 rounded-3xl glass overflow-hidden border border-white/5 z-40 pointer-events-none" />

              {/* 3. Rover Viewer (Highest) */}
              <div className="absolute inset-0 z-[60] rounded-3xl overflow-hidden">
                <ModelViewer
                  modelPath={currentRover.modelPath}
                  rotation={currentRover.rotation}
                  position={currentRover.position}
                  scale={currentRover.scale}
                  lighting={currentRover.lighting}
                />
              </div>

              {/* 🔥 Overlay ABOVE 3D */}
              <div
                className="
                pointer-events-none
                absolute top-0 left-0 right-0
                p-6
                z-[50]
                flex flex-row items-center justify-center gap-4
                bg-gradient-to-b from-black/90 via-black/50 to-transparent
              "
              >
                <h3
                  className="text-2xl md:text-3xl font-display font-bold text-white mb-0"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {currentRover.name}
                </h3>

                <div className="flex items-center text-primary/90 text-sm font-mono tracking-wider">
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                    GEN {currentRover.generation}
                  </span>
                </div>
              </div>
            </div>


            <FleetLinkButton href="/fleet/rovers" label={`Explore all ${roverData.length} generations of our rovers in 3D`} />
          </div>

          {/* Right Specs */}
          <div ref={rightColRef} className="space-y-2 h-full flex flex-col justify-center order-3 lg:order-3">
            <div className="w-full">
              <FuturisticCard borderColor="rgba(6, 182, 212, 0.3)" gridOpacity="opacity-20">
                <div className="flex flex-col space-y-4 p-6">
                  <h3 className="text-xl font-bold text-primary mb-2 font-display tracking-wide">
                    Features
                  </h3>
                  <ul className="space-y-4">
                    {currentRover.rightSpecs.map((spec, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/80 mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
                        <span className="leading-relaxed">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FuturisticCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
