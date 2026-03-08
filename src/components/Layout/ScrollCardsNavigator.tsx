import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { maxCardsPerRow } from 'src/config'
import { trackPageScroll } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'

export const ScrollCardsNavigator = () => {
  const { cards } = useUserPreferences()
  const [leftButtonVisible, setLeftButtonVisible] = useState(false)
  const [rightButtonVisible, setRightButtonVisible] = useState(false)
  const scrollBarContainer = useRef<HTMLElement | null>(null)

  const handleScroll = (e: Event) => {
    const target = e.target as HTMLElement

    // Prevent scrolling conflicts between cards container and child elements
    if (target.getAttribute('data-cards-container') !== 'true') {
      return
    }

    if (cards.length <= maxCardsPerRow) {
      setLeftButtonVisible(false)
      setRightButtonVisible(false)
    } else {
      const { scrollLeft, scrollWidth, offsetWidth } = target
      setLeftButtonVisible(scrollLeft > 100)
      const scrollRight = scrollWidth - offsetWidth - Math.abs(scrollLeft)
      setRightButtonVisible(scrollRight > 100)
    }
  }

  const handleKeyboardKeys = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      scrollTo('left')
    } else if (e.key === 'ArrowRight') {
      scrollTo('right')
    }
  }, [])

  useLayoutEffect(() => {
    scrollBarContainer.current = document.querySelector('[data-cards-container="true"]')
  }, [])

  useEffect(() => {
    scrollBarContainer.current?.addEventListener('scroll', handleScroll, true)
    window.addEventListener('keydown', handleKeyboardKeys)
    return () => {
      window.removeEventListener('keydown', handleKeyboardKeys)
      scrollBarContainer.current?.removeEventListener('scroll', handleScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handleKeyboardKeys])

  useEffect(() => {
    setRightButtonVisible(cards.length > maxCardsPerRow)
  }, [cards])

  const scrollTo = (direction: 'left' | 'right') => {
    if (!scrollBarContainer.current) {
      return
    }
    trackPageScroll(direction)
    const { scrollLeft } = scrollBarContainer.current
    const { offsetWidth } = scrollBarContainer.current?.firstChild?.firstChild as HTMLElement
    const position = direction === 'left' ? scrollLeft - offsetWidth : scrollLeft + offsetWidth

    scrollBarContainer.current.scrollTo({
      left: position,
      behavior: 'smooth',
    })
  }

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
