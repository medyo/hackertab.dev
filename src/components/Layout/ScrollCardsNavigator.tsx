import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { trackPageScroll } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'

export const ScrollCardsNavigator = () => {
  const { cards, maxVisibleCards } = useUserPreferences()
  const [leftButtonVisible, setLeftButtonVisible] = useState(false)
  const [rightButtonVisible, setRightButtonVisible] = useState(false)
  const scrollBarContainer = useRef<HTMLElement | null>(null)

  const updateNavigationVisibility = useCallback((target: HTMLElement | null) => {
    if (!target) {
      setLeftButtonVisible(false)
      setRightButtonVisible(false)
      return
    }

    const scrollLeft = Math.abs(target.scrollLeft)
    const maxScrollLeft = Math.max(0, target.scrollWidth - target.clientWidth)
    setLeftButtonVisible(scrollLeft > 1)
    setRightButtonVisible(maxScrollLeft - scrollLeft > 1)
  }, [])

  const handleScroll = useCallback(
    (e: Event) => {
      const target = e.target as HTMLElement

      if (target.getAttribute('data-cards-container') !== 'true') {
        return
      }

      updateNavigationVisibility(target)
    },
    [updateNavigationVisibility]
  )

  const scrollTo = useCallback((direction: 'left' | 'right') => {
    const container = scrollBarContainer.current
    const firstCard = container?.querySelector<HTMLElement>(':scope > [data-card-wrapper]')
    if (!container || !firstCard) {
      return
    }

    trackPageScroll(direction)
    const styles = window.getComputedStyle(container)
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0
    const distance = firstCard.offsetWidth + gap

    container.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    })
  }, [])

  const handleKeyboardKeys = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        scrollTo('left')
      } else if (e.key === 'ArrowRight') {
        scrollTo('right')
      }
    },
    [scrollTo]
  )

  useLayoutEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      updateNavigationVisibility(scrollBarContainer.current)
    })

    const connectToCardsContainer = () => {
      const nextContainer = document.querySelector<HTMLElement>('[data-cards-container="true"]')
      if (nextContainer === scrollBarContainer.current) {
        updateNavigationVisibility(nextContainer)
        return
      }

      if (scrollBarContainer.current) {
        resizeObserver.unobserve(scrollBarContainer.current)
      }
      scrollBarContainer.current = nextContainer
      if (nextContainer) {
        resizeObserver.observe(nextContainer)
      }
      updateNavigationVisibility(nextContainer)
    }

    connectToCardsContainer()
    window.addEventListener('resize', connectToCardsContainer)
    return () => {
      window.removeEventListener('resize', connectToCardsContainer)
      resizeObserver.disconnect()
    }
  }, [cards.length, updateNavigationVisibility])

  useEffect(() => {
    document.addEventListener('scroll', handleScroll, true)
    window.addEventListener('keydown', handleKeyboardKeys)
    return () => {
      window.removeEventListener('keydown', handleKeyboardKeys)
      document.removeEventListener('scroll', handleScroll, true)
    }
  }, [handleKeyboardKeys, handleScroll])

  useEffect(() => {
    updateNavigationVisibility(scrollBarContainer.current)
  }, [cards, maxVisibleCards, updateNavigationVisibility])

  return (
    <div className="scrollCardsNavigator">
      {leftButtonVisible && (
        <button
          aria-label="Previous cards"
          className="absolute left-0 top-[45%] z-[2] hidden size-12 cursor-pointer items-center justify-center rounded-full border-0 bg-card-action-bg text-card-action-fg opacity-80 shadow-[0_0_20px_var(--card-border-color)] hover:opacity-100 md:flex"
          onClick={() => scrollTo('left')}
        >
          <FiChevronLeft size={32} />
        </button>
      )}
      {rightButtonVisible && (
        <button
          aria-label="Next cards"
          className="absolute right-0 top-[45%] z-[2] hidden size-12 cursor-pointer items-center justify-center rounded-full border-0 bg-card-action-bg text-card-action-fg opacity-80 shadow-[0_0_20px_var(--card-border-color)] hover:opacity-100 md:flex"
          onClick={() => scrollTo('right')}
        >
          <FiChevronRight size={32} />
        </button>
      )}
    </div>
  )
}
