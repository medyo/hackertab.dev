import React from 'react'
import clsx from 'clsx'
import { BsRssFill } from 'react-icons/bs'
import { SUPPORTED_CARDS } from 'src/config/supportedCards'
import { useUserPreferences } from 'src/stores/preferences'
import { SelectedCard } from 'src/types'
import { centerElementInScrollContainer } from 'src/utils/scroll'

type MobileSourceNavigationProps = {
  selectedCard: SelectedCard
  setSelectedCard: (card: SelectedCard) => void
}

export const MobileSourceNavigation = ({
  selectedCard,
  setSelectedCard,
}: MobileSourceNavigationProps) => {
  const { cards, userCustomCards } = useUserPreferences()
  const AVAILABLE_CARDS = [...SUPPORTED_CARDS, ...userCustomCards]
  return (
    <nav
      aria-label="Sources"
      className="flex w-full shrink-0 overflow-x-auto overscroll-x-contain border-b border-card-border bg-card-bg [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
    >
      {cards.map((card) => {
        const constantCard = AVAILABLE_CARDS.find((c) => c.value === card.name)
        if (!constantCard) return null

        const isSelected = selectedCard?.name === card.name

        return (
          <button
            key={card.name}
            type="button"
            className={clsx(
              'relative inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap border-0 bg-transparent px-4 py-3 text-sm transition-colors hover:bg-card-focus focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary',
              isSelected ? 'font-bold text-text-primary' : 'text-text-secondary'
            )}
            aria-label={constantCard?.label || card.name}
            aria-pressed={isSelected}
            onClick={(event) => {
              setSelectedCard(card)
              centerElementInScrollContainer(event.currentTarget)
            }}
          >
            {React.isValidElement(constantCard?.icon) ? (
              <span
                aria-hidden="true"
                className="inline-flex size-5 shrink-0 items-center justify-center [&_img]:max-h-full [&_img]:max-w-full [&_img]:object-contain [&_svg]:size-5"
              >
                {constantCard.icon}
              </span>
            ) : typeof constantCard?.icon === 'string' ? (
              <img src={constantCard.icon} alt="" className="size-5 shrink-0 object-contain" />
            ) : (
              <BsRssFill aria-hidden="true" className="size-5 shrink-0" />
            )}
            <span>{constantCard?.label || card.name}</span>
            {isSelected && (
              <span
                aria-hidden="true"
                className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-primary"
              />
            )}
          </button>
        )
      })}
    </nav>
  )
}
