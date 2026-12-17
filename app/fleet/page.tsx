import { redirect } from "next/navigation"

// The fleet is split into /fleet/rovers and /fleet/drones. Keep the old URL working.
export default function FleetIndexPage() {
  redirect("/fleet/rovers")
}
