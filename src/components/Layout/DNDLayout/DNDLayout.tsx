import { useLayoutEffect, useRef } from 'react'
import { BsChevronDown } from 'react-icons/bs'
import { SearchBarWithLogo } from 'src/components/Elements'

export const DNDLayout = () => {
  const cardsLayoutContainer = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    cardsLayoutContainer.current = document.querySelector('.AppContent')
  }, [])

  const onScrollToCardsLayoutClicked = () => {
    if (!cardsLayoutContainer.current) {
      return
    }
    cardsLayoutContainer.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="mx-2 flex min-h-full flex-col items-center justify-center">
      <div className="dnd-search-widget flex w-full grow items-center justify-center">
        <SearchBarWithLogo />
      </div>

      <button
        className="scroll-to-cards group invisible flex cursor-pointer flex-col items-center gap-3 bg-transparent pb-16 pt-5 text-lg text-text-primary transition-all duration-200 ease-in sm:pb-5"
        onClick={() => onScrollToCardsLayoutClicked()}>
        Scroll for Dev News
        <BsChevronDown className="text-xl transition-all duration-300 ease-in-out group-hover:translate-y-2" />
      </button>
    </section>
  )
}
