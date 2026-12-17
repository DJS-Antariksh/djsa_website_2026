import type { Metadata } from "next"
import FleetPage from "@/components/fleet/FleetPage"

export const metadata: Metadata = {
  title: "Our Drones | DJS Antariksh",
  description:
    "Explore every generation of DJS Antariksh drones in 3D — from Jatayu to Akshayaan.",
  openGraph: {
    title: "Our Drones | DJS Antariksh",
    description: "Explore every generation of DJS Antariksh drones in 3D.",
    type: "website",
  },
}

export default function DronesFleetPage() {
  return <FleetPage kind="drones" />
}
