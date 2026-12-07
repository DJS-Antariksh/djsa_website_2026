"use client"

import dynamic from "next/dynamic"
import { ArrowLeft } from "lucide-react"
import FuturisticCard from "@/components/ui/FuturisticCard"
import Footer from "@/sections/footer"
import { droneData, roverData } from "@/data/site-data"

// Every rover and drone in 3D. The home page only loads the latest of each and
// links here (in a new tab) so these heavier models never slow it down.
// Each viewer only mounts its canvas once it scrolls near the screen.
const RoverViewer = dynamic(() => import("@/components/RoverViewer"), { ssr: false })
const DroneViewer = dynamic(() => import("@/components/DroneViewer"), { ssr: false })

type FleetItem = {
  id: string
  name: string
  badge: string
  year: string
  modelPath: string
  leftSpecs: string[]
  rightSpecs: string[]
  rotation?: [number, number, number]
  position?: [number, number, number]
  scale?: [number, number, number] | number
}

const rovers: FleetItem[] = roverData.map((r) => ({ ...r, badge: `GEN ${r.generation}` }))
const drones: FleetItem[] = droneData.map((d) => ({ ...d, badge: d.prototype }))

function SpecList({ title, specs }: { title: string; specs: string[] }) {
  return (
    <FuturisticCard borderColor="rgba(6, 182, 212, 0.3)" gridOpacity="opacity-20">
      <div className="flex flex-col space-y-3 p-5">
        <h4 className="text-lg font-bold text-primary font-display tracking-wide">{title}</h4>
        <ul className="space-y-3">
          {specs.map((spec, index) => (
            <li key={index} className="flex items-start space-x-3 text-sm text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/80 mt-1.5 flex-shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
              <span className="leading-relaxed">{spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </FuturisticCard>
  )
}

// Same layout as the home page: specs | model | features
function FleetEntry({ item, kind }: { item: FleetItem; kind: "rover" | "drone" }) {
  const Viewer = kind === "rover" ? RoverViewer : DroneViewer
  return (
    // Width matches the grid below (300 + 460 + 300 + two 40px gaps) so the year lines up with the specs card
    <div className="w-full lg:max-w-[1140px] mx-auto space-y-6">
    <div className="flex items-center gap-4">
      <h3 className="text-2xl md:text-3xl font-bold text-primary tracking-wider" style={{ fontFamily: "var(--font-display)" }}>
        {item.year}
      </h3>
      <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
    </div>
    <article className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,460px)_300px] lg:justify-center gap-8 lg:gap-10 items-center">
      <div className="order-2 lg:order-1">
        <SpecList title="System Specs" specs={item.leftSpecs} />
      </div>

      <div className="order-1 lg:order-2 relative aspect-square w-full max-w-[460px] mx-auto rounded-3xl glass overflow-hidden border border-white/5">
        <div className="absolute inset-0 z-10">
          <Viewer modelPath={item.modelPath} rotation={item.rotation} position={item.position} scale={item.scale} />
        </div>
        <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 p-5 flex flex-col items-center gap-1 bg-gradient-to-b from-black/90 via-black/50 to-transparent">
          <div className="flex items-center justify-center gap-3">
            <h3 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>
              {item.name}
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary/90 text-sm font-mono tracking-wider">
              {item.badge}
            </span>
          </div>
        </div>
      </div>

      <div className="order-3">
        <SpecList title="Features" specs={item.rightSpecs} />
      </div>
    </article>
    </div>
  )
}

function FleetSection({ id, title, subtitle, items, kind }: { id: string; title: string; subtitle: string; items: FleetItem[]; kind: "rover" | "drone" }) {
  return (
    <section id={id} className="scroll-mt-24 px-6 md:px-10 lg:px-16 py-16 max-w-7xl mx-auto space-y-16">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>
          {title}
        </h2>
        <div className="mt-1 mb-3 h-1 w-24 mx-auto bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent" />
        <p className="text-muted-foreground text-sm">{subtitle}</p>
      </div>
      {items.map((item) => (
        <FleetEntry key={item.id} item={item} kind={kind} />
      ))}
    </section>
  )
}

export default function FleetPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <div className="fixed top-6 left-6 z-50">
        <a
          href="/"
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </div>

      <header className="pt-28 pb-4 px-6 text-center space-y-3">
        <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-muted-foreground">DJS Antariksh</p>
        <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
          Our Fleet
        </h1>
        <nav className="flex justify-center gap-3 pt-2">
          <a href="#rovers" className="px-4 py-1.5 rounded-full glass border border-white/10 text-sm hover:bg-primary/20 transition-colors">
            Rovers
          </a>
          <a href="#drones" className="px-4 py-1.5 rounded-full glass border border-white/10 text-sm hover:bg-primary/20 transition-colors">
            Drones
          </a>
        </nav>
      </header>

      <FleetSection id="rovers" title="Our Rovers" subtitle={`${rovers.length} Generations of Innovation`} items={rovers} kind="rover" />
      <FleetSection id="drones" title="Our Drones" subtitle={`${drones.length} Generations of Innovation`} items={drones} kind="drone" />

      <Footer />
    </main>
  )
}
