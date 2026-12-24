"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import Footer from "@/sections/footer"
import IRCNavbar from "@/sections/irc-navbar"
import { motion } from "framer-motion"
import TiltedCard from "@/sections/card"
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials"
import HyperspaceLoader from "@/components/HyperspaceLoader"
import HyperspaceBackLink from "@/components/HyperspaceBackLink"

// Above-the-fold hero images only; below-the-fold images load lazily.
const pageImages = [
  "/irc/irc-carousel-1.webp",
  "/irc/irc-exhibition-2.webp",
  "/irc/irc-carousel-3-centered.webp",
]

const carouselSlides = [
  { src: "/irc/irc-carousel-1.webp", alt: "Judges watching the rover perform the IDMO task" },
  { src: "/irc/irc-exhibition-2.webp", alt: "DJS Antariksh team with the rover at the IRC exhibition" },
  { src: "/irc/irc-carousel-3-centered.webp", alt: "Rover on the IRC terrain" },
]

const missions = [
  {
    title: "ABEX",
    description:
      "The rover will serve as a mobile science lab to investigate Mars analog environments for signs of extinct or extant life. The rover must be equipped with at least one instrument or assay capable of detecting life, chosen by the team. It will collect and analyze subsurface samples of at least 10g from depths of 10 cm or more from multiple sites. The rover must also document sites using wide-angle panoramas (1:3 height-to-width ratio) with GPS coordinates, elevation, cardinal directions, and scale, alongside close-up, high-resolution images. The rover will drop a sample at a designated location for future retrieval during the Reconnaissance and Autonomous Delivery Mission.",
    image: "/irc/irc-abex-3x2.webp",
  },
  {
    title: "RADO",
    description:
      "The Reconnaissance and Autonomous Delivery Operation (RADO) mission requires the rover to operate across varied terrain where in the first stage, the rover performs reconnaissance for 10 minutes, searching for objects, capturing their photos and GPS coordinates, and optionally storing one of them. The second stage is a 20 minute autonomous delivery task where the rover must pick up and deliver objects such as tools, containers, or rocks to specified GPS points and colour markers. Teams are evaluated on their ability to correctly locate, store, and deliver objects and the accuracy of placement within the allotted time.",
    image: "/irc/irc-rado.webp",
  },
  {
    title: "IDMO",
    description:
      "The Instrument Deployment and Maintenance Operation (IDMO) mission involves precise tasks using the rover's robotic arm. It includes two stages: Instrument Maintenance, where the rover picks and places a cache, operates panels, interacts with switches, knobs, joysticks, and plugs, and performs other fine operations; and Instrument Deployment, where the rover retrieves and places sample caches in designated locations near collection panel and reads codes, patterns or text displayed near the panel for verification by judges.",
    image: "/irc/idmo.webp",
  },
  {
    title: "BPP & PIMA",
    description:
      "The Business and Partnership Plan (BPP) mission examines the ability of a team to develop business skills, build partnerships, and secure sponsorships. It emphasises effective planning, communication, and teamwork with industry and academia to help ensure the project’s long-term success. The Project Implementation and Management Assessment (PIMA) evaluates the project and the final rover design through direct interaction between teams and judges. Teams present their development process, addressing important engineering and management elements, from strategic planning to manufacturing, testing, and spin-offs from the project.",
    image: "/irc/bpp.webp",
  },
  {
    title: "Exhibition",
    description:
      "The Rover Exhibition facilitates interaction between teams, judges, and the local academia fostering interest and inspiring students. Teams showcase the capabilities of their rovers through standee flex banners, helping cultivate professional connections that support future collaboration. The exhibition also aims to motivate young individuals to explore the fields of science and robotics by highlighting their significance and relevance in today's world.",
    image: "/irc/irc-carousel-2.webp",
  },
]

export default function IRCPage() {
  return (
    <HyperspaceLoader images={pageImages}>
      <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
        <IRCNavbar />

        <div className="fixed top-6 left-6 z-50">
          <HyperspaceBackLink
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </HyperspaceBackLink>
        </div>

        <motion.section
          id="about"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="min-h-screen flex flex-col justify-center pt-24 pb-12 px-6 md:px-10 lg:px-12 max-w-[90rem] mx-auto space-y-6"        >
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-muted-foreground text-center">
            International Rover Challenge 2026
          </p>
          <AnimatedTestimonials
            slides={carouselSlides}
            gridClassName="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:items-start"
            imageStackClassName="relative w-full aspect-[4/3] self-start"
          >
            <p className="text-base md:text-lg text-gray-300 leading-relaxed text-justify">
              The International Rover Challenge 2026 is a prestigious global competition that brings together teams from
              universities across the world to design and build advanced Martian rovers capable of executing a range of
              mission-inspired tasks that assess engineering innovation, system reliability, and field performance. The
              development of these rovers demands cutting-edge mechanical design supported by the cohesive integration of
              electronic and AI-enabled subsystems, all operating together as a unified robotic system to ensure durability,
              and functionality in extreme environments. The teams must prepare a rover capable of navigating uneven
              terrain, detecting designated cones, performing manipulation tasks with the robotic arm of the rover, and
              collecting data for further scientific research. Beyond the technical capabilities of the rover, the challenge
              enables the participants to gain comprehensive understanding of end-to-end project execution and contribute to
              the future of space exploration, planetary rover development, and autonomous systems.
            </p>
          </AnimatedTestimonials>
        </motion.section>

        <section id="missions" className="pt-12 pb-16 px-6 md:px-10 lg:px-16 max-w-7xl mx-auto space-y-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4"
          >
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-muted-foreground">Competition Tasks</p>
            <h2 className="text-3xl md:text-4xl font-bold">Missions</h2>
          </motion.div>

          <div className="space-y-24">
            {missions.map((mission, index) => (
              <motion.div
                key={mission.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-16`}
              >
                <div className="flex-1 space-y-6 text-left flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-primary">{mission.title}</h3>
                  <p className="text-base md:text-lg text-gray-300 leading-relaxed text-justify">                    {mission.description}
                  </p>
                </div>
                <div className="w-full lg:w-1/2 aspect-[3/2]">
                  {/* Replaced static Image with TiltedCard for interactivity */}
                  <TiltedCard
                    imageSrc={mission.image || "/placeholder.svg"}
                    altText={mission.title}
                    containerWidth="100%"
                    containerHeight="100%" // Uses parent height
                    scaleOnHover={1.05}
                    rotateAmplitude={8}
                    showTooltip={false}
                    loading="lazy"
                    fetchPriority="low"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <motion.section
          id="experience"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="pt-24 pb-16 px-6 md:px-10 lg:px-16 max-w-5xl mx-auto space-y-12 text-center"
        >
          <div className="space-y-4">
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-muted-foreground">Team Journey</p>
            <h2 className="text-3xl md:text-4xl font-bold">Our Experience</h2>
          </div>

          <div className="space-y-8">
            <div className="relative w-full aspect-[3/2]">
              <TiltedCard
                imageSrc="/irc/irc-experience.webp"
                altText="DJS Antariksh team with the trophy at IRC 2026"
                containerWidth="100%"
                containerHeight="100%"
                scaleOnHover={1.03}
                rotateAmplitude={5}
                showTooltip={false}
                loading="lazy"
                fetchPriority="low"
              />
            </div>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed text-justify">
              Competing at the International Rover Challenge (IRC) has been a truly memorable experience. It pushed our
              technical capabilities and managerial skills beyond our limits. From brainstorming to manufacturing the
              rover for complex challenges like autonomous navigation and scientific exploration, the competition
              thoroughly tests our engineering expertise. Coordinated efforts among various departments enabled the team
              to develop a rover fully equipped “To Decipher Unimaginable”. Furthermore, competing alongside international
              teams helps us understand different methodologies and approaches, giving us practical insights that
              strengthens our overall learning and offers a broader perspective on innovation, turning the event into a
              platform for cross-cultural learning and professional growth. Securing a podium finish for the past two
              years has left us incredibly inspired and proud, giving us confidence as a team. However, we view this
              success not as a final destination, but as a strong foundation to build upon. Using this experience as a
              solid framework, we strive to improve our skills and achieve even greater heights this year.
            </p>
          </div>
        </motion.section>

        <Footer />
      </main>
    </HyperspaceLoader>
  )
}
