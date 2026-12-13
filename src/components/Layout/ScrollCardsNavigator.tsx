import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { trackPageScroll } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'

export const ScrollCardsNavigator = ({ container }: { container: HTMLDivElement | null }) => {
  const { cards, maxVisibleCards } = useUserPreferences()
  const [leftButtonVisible, setLeftButtonVisible] = useState(false)
  const [rightButtonVisible, setRightButtonVisible] = useState(false)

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

  const scrollTo = useCallback(
    (direction: 'left' | 'right') => {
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
    },
    [container]
  )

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
    const updateVisibility = () => updateNavigationVisibility(container)
    updateVisibility()
    if (!container) {
      return
    }

    const resizeObserver = new ResizeObserver(updateVisibility)
    resizeObserver.observe(container)
    // Card widths can change without the track itself changing size.
    const firstCard = container.querySelector<HTMLElement>(':scope > [data-card-wrapper]')
    if (firstCard) {
      resizeObserver.observe(firstCard)
    }
    container.addEventListener('scroll', updateVisibility)
    return () => {
      container.removeEventListener('scroll', updateVisibility)
      resizeObserver.disconnect()
    }
  }, [container, cards.length, updateNavigationVisibility])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyboardKeys)
    return () => {
      window.removeEventListener('keydown', handleKeyboardKeys)
    }
  }, [handleKeyboardKeys])

  useEffect(() => {
    updateNavigationVisibility(container)
  }, [container, cards, maxVisibleCards, updateNavigationVisibility])

  return (
    <div>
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
