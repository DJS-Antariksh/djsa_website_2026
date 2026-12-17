"use client"

interface ImageLoadingOverlayProps {
  /** When false, the loading layers smoothly fade away. */
  visible: boolean
}

/**
 * Blue-themed loading animation drawn over blurred image placeholders:
 * drifting glow orbs, a pulsing dot grid, and a diagonal shimmer sweep.
 */
export default function ImageLoadingOverlay({ visible }: ImageLoadingOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] overflow-hidden rounded-[inherit] transition-opacity duration-500 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Glow orbs (blue themed) */}
      <div className="image-loading-orb image-loading-orb-1 absolute -left-[12%] top-[8%] h-[55%] w-[55%] rounded-full bg-sky-500/55 blur-[60px]" />
      <div className="image-loading-orb image-loading-orb-2 absolute -right-[10%] top-[18%] h-[50%] w-[50%] rounded-full bg-blue-600/50 blur-[60px]" />
      <div className="image-loading-orb image-loading-orb-3 absolute -bottom-[15%] left-[25%] h-[55%] w-[55%] rounded-full bg-cyan-400/45 blur-[60px]" />
      <div className="image-loading-orb image-loading-orb-4 absolute right-[18%] top-[42%] h-[35%] w-[35%] rounded-full bg-indigo-500/45 blur-[60px]" />

      {/* 16px dot grid with diagonal opacity wave */}
      <div className="image-loading-dots absolute inset-0" />

      {/* Diagonal shimmer sweep */}
      <div className="image-loading-shimmer absolute inset-0" />
    </div>
  )
}
