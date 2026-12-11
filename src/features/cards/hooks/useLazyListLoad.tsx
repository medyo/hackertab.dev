import { useLayoutEffect, useRef, useState } from 'react'

type useLazyListLoadProps =
  | {
      rootMargin?: string
    }
  | undefined

export const useLazyListLoad = (
  { rootMargin }: useLazyListLoadProps = {
    rootMargin: '0px',
  }
) => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return

    const bounds = element.getBoundingClientRect()
    const isInitiallyVisible =
      bounds.bottom > 0 &&
      bounds.right > 0 &&
      bounds.top < window.innerHeight &&
      bounds.left < window.innerWidth

    // IntersectionObserver callbacks run asynchronously. Start loading cards
    // already in the viewport during layout so their request is not delayed.
    if (isInitiallyVisible) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, isVisible }
}
