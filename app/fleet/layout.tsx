import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Fleet | DJS Antariksh",
  description:
    "Explore every generation of DJS Antariksh rovers and drones in 3D — from Prayaan to Avyaan and Jatayu to Akshayaan.",
  openGraph: {
    title: "Our Fleet | DJS Antariksh",
    description:
      "Explore every generation of DJS Antariksh rovers and drones in 3D.",
    type: "website",
  },
}

export default function FleetLayout({ children }: { children: React.ReactNode }) {
  return children
}
