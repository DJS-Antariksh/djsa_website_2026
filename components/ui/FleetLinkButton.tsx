import { ExternalLink } from "lucide-react"

// Sits under the home-page rover/drone viewer. The full set of 3D models lives
// on the /fleet/rovers and /fleet/drones pages, opened in a new tab so their loading never slows down the home page.
export default function FleetLinkButton({ href, label }: { href: string; label: string }) {
  return (
    <div className="flex justify-center mt-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full glass border border-primary/40 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary/20 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.2)]"
      >
        {label}
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  )
}
