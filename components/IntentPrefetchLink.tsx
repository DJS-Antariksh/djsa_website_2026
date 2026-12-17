"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useRef, type ComponentProps } from "react"

type IntentPrefetchLinkProps = ComponentProps<typeof Link>

/**
 * A Next.js Link that disables automatic viewport prefetching and instead
 * prefetches its route only when the user shows intent (hover, focus, touch).
 */
export default function IntentPrefetchLink({
  href,
  onMouseEnter,
  onFocus,
  onTouchStart,
  ...props
}: IntentPrefetchLinkProps) {
  const router = useRouter()
  const prefetchedRef = useRef(false)

  const prefetchRoute = useCallback(() => {
    if (prefetchedRef.current || typeof href !== "string") return
    prefetchedRef.current = true
    router.prefetch(href)
  }, [href, router])

  return (
    <Link
      href={href}
      prefetch={false}
      onMouseEnter={(event) => {
        prefetchRoute()
        onMouseEnter?.(event)
      }}
      onFocus={(event) => {
        prefetchRoute()
        onFocus?.(event)
      }}
      onTouchStart={(event) => {
        prefetchRoute()
        onTouchStart?.(event)
      }}
      {...props}
    />
  )
}
