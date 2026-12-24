"use client";

import { useEffect, useState, useTransition } from "react"
import dynamic from "next/dynamic"
import NavBar from "@/sections/nav-bar"
import HeroSection from "@/sections/hero-section"
import LoadingPage from "@/sections/loading-page4"
import DeferredSection from "@/components/DeferredSection"
import { teamDataByYear } from "@/data/site-data"


const AboutSection = dynamic(() => import("@/sections/about-section"), { ssr: false })

const MissionVisionSection = dynamic(() => import("@/sections/MissionVisionSection"), { ssr: false })

const OurRover = dynamic(() => import("@/sections/our-rover"), { ssr: false })

const OurDrone = dynamic(() => import("@/sections/our-drone"), { ssr: false })

const Departments = dynamic(() => import("@/sections/departments"), { ssr: false })

const Team = dynamic(() => import("@/sections/team"), { ssr: false })

const Achievements = dynamic(() => import("@/sections/achievements"), { ssr: false })

const Sponsors = dynamic(() => import("@/sections/sponsors"), { ssr: false })

const Videos = dynamic(() => import("@/sections/videos"), { ssr: false })

const Instagram = dynamic(() => import("@/sections/instagram"), { ssr: false })

const ContactUs = dynamic(() => import("@/sections/contact-us"), { ssr: false })

const Footer = dynamic(() => import("@/sections/footer"), { ssr: false })

const CRITICAL_IMAGE_URLS = [
  "/brand/AntarikshLogo.webp", // visible immediately on first paint
]

// Lead the About carousel with the 2026 season photos. These are fetched as soon
// as the page mounts (without blocking the loader) so the carousel opens on a
// ready 2026 image rather than an older archive photo.
const ABOUT_2026_IMAGE_URLS = [
  "/aboutus_images/ERC_2026.webp",
  "/aboutus_images/about_2026_1.webp",
]

// Warm the current team's member photos at startup so the Team section opens
// instantly while every other section keeps its normal loading behavior.
const TEAM_2026_2027_IMAGE_URLS = (teamDataByYear["2026-2027"] ?? [])
  .map((member) => member.image)
  .filter((image): image is string => Boolean(image))

function preloadImages(urls: string[]) {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<void>((resolve) => {
          const img = new Image()
          img.onload = () => resolve()
          img.onerror = () => resolve()
          img.src = url
        }),
    ),
  )
}

export default function Home() {
  const [isModelReady, setIsModelReady] = useState(false)
  const [showPage, setShowPage] = useState(false)
  const [areImagesReady, setAreImagesReady] = useState(false)
  const [enableHero3D, setEnableHero3D] = useState<boolean>(() => {
    if (typeof window === "undefined") return true
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    return !motionQuery.matches
  })
  const [, startTransition] = useTransition()

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")

    const update = () => {
      const allow = !motionQuery.matches
      setEnableHero3D(allow)
    }

    update()

    const add = (mq: MediaQueryList, handler: () => void) => {
      if (mq.addEventListener) {
        mq.addEventListener("change", handler)
      } else {
        // @ts-ignore legacy Safari
        mq.addListener(handler)
      }
    }

    const remove = (mq: MediaQueryList, handler: () => void) => {
      if (mq.removeEventListener) {
        mq.removeEventListener("change", handler)
      } else {
        // @ts-ignore legacy Safari
        mq.removeListener(handler)
      }
    }

    add(motionQuery, update)

    return () => {
      remove(motionQuery, update)
    }
  }, [])

  // Ensure all hero + section photos are loaded before letting the loader exit
  useEffect(() => {
    let cancelled = false
    preloadImages(CRITICAL_IMAGE_URLS).finally(() => {
      if (!cancelled) setAreImagesReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [])

  // Start fetching the 2026-2027 team photos immediately, without blocking the
  // loader/hero on them.
  useEffect(() => {
    preloadImages(TEAM_2026_2027_IMAGE_URLS)
  }, [])

  // Warm the first (2026) About carousel photos only after the hero is revealed,
  // so they do not compete with the hero model for bandwidth.
  useEffect(() => {
    if (!showPage) return
    preloadImages(ABOUT_2026_IMAGE_URLS)
  }, [showPage])

  useEffect(() => {
    if (enableHero3D) {
      setIsModelReady(false)
      return
    }

    setIsModelReady(true)
  }, [enableHero3D])

  const allAssetsReady = isModelReady && areImagesReady

  useEffect(() => {
    if (allAssetsReady) {
      const timer = setTimeout(() => {
        startTransition(() => {
          setShowPage(true)
        })
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [allAssetsReady])

  // Loader stays until the GLB reports ready; once it exits, the rest of the page mounts.
  return (
    <>
      <LoadingPage show={!showPage} />

      <main className={`relative min-h-screen text-foreground overflow-x-hidden transition-opacity duration-600 ${showPage ? "opacity-100" : "opacity-0"
        }`}>

        {/* Hero must stay mounted so the GLB can load while the loader is visible */}
        <HeroSection
          enable3D={enableHero3D}
          revealed={showPage}
          onModelLoaded={() => setIsModelReady(true)}
        />

        {showPage && (
          <div className="transition-opacity duration-500 opacity-100">
            <NavBar />
            <AboutSection />
            <DeferredSection id="mission-vision" minHeight="85vh">
              <MissionVisionSection />
            </DeferredSection>
            <DeferredSection id="rover" minHeight="100vh">
              <OurRover />
            </DeferredSection>
            <DeferredSection id="drone" minHeight="100vh">
              <OurDrone />
            </DeferredSection>
            <DeferredSection id="departments" minHeight="100vh">
              <Departments />
            </DeferredSection>
            <DeferredSection id="team" minHeight="100vh">
              <Team />
            </DeferredSection>
            <DeferredSection id="achievements" minHeight="90vh">
              <Achievements />
            </DeferredSection>
            <DeferredSection id="sponsors" minHeight="80vh">
              <Sponsors />
            </DeferredSection>
            <DeferredSection id="videos" minHeight="90vh">
              <Videos />
            </DeferredSection>
            <DeferredSection id="instagram" minHeight="90vh">
              <Instagram />
            </DeferredSection>
            <DeferredSection id="contact" minHeight="70vh">
              <ContactUs />
            </DeferredSection>
            <DeferredSection minHeight="40vh">
              <Footer />
            </DeferredSection>
          </div>
        )}
      </main>
    </>
  );
}

