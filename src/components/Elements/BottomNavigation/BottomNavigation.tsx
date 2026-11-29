import React from 'react'
import clsx from 'clsx'
import { BsRssFill } from 'react-icons/bs'
import { SUPPORTED_CARDS } from 'src/config/supportedCards'
import { useUserPreferences } from 'src/stores/preferences'
import { SelectedCard } from 'src/types'

type BottomNavigationProps = {
  selectedCard: SelectedCard
  setSelectedCard: (card: SelectedCard) => void
}

export const BottomNavigation = ({ selectedCard, setSelectedCard }: BottomNavigationProps) => {
  const { cards, userCustomCards } = useUserPreferences()
  const AVAILABLE_CARDS = [...SUPPORTED_CARDS, ...userCustomCards]
  return (
    <div className="fixed bottom-0 left-0 z-[1] flex h-[54px] w-full flex-row items-center bg-card-bg text-center shadow-[0_0_20px_var(--card-border-color)] md:hidden">
      {cards.map((card) => {
        const constantCard = AVAILABLE_CARDS.find((c) => c.value === card.name)

        return (
          <button
            key={card.name}
            className={clsx(
              'm-0 inline-flex h-full min-w-0 flex-1 cursor-pointer items-center justify-center overflow-hidden border-0 bg-transparent p-0 text-text-primary hover:bg-card-focus',
              selectedCard && selectedCard.name === card.name && 'bg-card-focus'
            )}
            aria-label={constantCard?.label || card.name}
            onClick={() => setSelectedCard(card)}>
            {React.isValidElement(constantCard?.icon) ? (
              <span className="inline-flex size-6 items-center justify-center [&_img]:max-h-full [&_img]:max-w-full [&_img]:object-contain [&_svg]:size-6">
                {constantCard.icon}
              </span>
            ) : typeof constantCard?.icon === 'string' ? (
              <img src={constantCard.icon} alt="" className="size-6 object-contain" />
            ) : (
              <BsRssFill className="size-6" />
            )}
          </button>
        )
      })}
    </div>
  )
}
