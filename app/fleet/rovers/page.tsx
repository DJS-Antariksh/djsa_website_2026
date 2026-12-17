import type { Metadata } from "next"
import FleetPage from "@/components/fleet/FleetPage"

export const metadata: Metadata = {
  title: "Our Rovers | DJS Antariksh",
  description:
    "Explore every generation of DJS Antariksh rovers in 3D — from Prayaan to Avyaan.",
  openGraph: {
    title: "Our Rovers | DJS Antariksh",
    description: "Explore every generation of DJS Antariksh rovers in 3D.",
    type: "website",
  },
}

export default function RoversFleetPage() {
  return <FleetPage kind="rovers" />
}
