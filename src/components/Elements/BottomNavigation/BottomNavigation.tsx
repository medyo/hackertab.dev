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
              'm-0 h-full grow cursor-pointer border-0 bg-transparent text-2xl leading-[56px] text-text-primary hover:block hover:h-full hover:bg-[#3c4f651f]',
              selectedCard && selectedCard.name === card.name && 'bg-[#3c4f651f]'
            )}
            onClick={() => setSelectedCard(card)}>
            {React.isValidElement(constantCard?.icon) ? (
              constantCard.icon
            ) : typeof constantCard?.icon === 'string' ? (
              <img src={constantCard.icon} alt="" className="size-[18px]" />
            ) : (
              <BsRssFill className="rss" />
            )}
          </button>
        )
      })}
    </div>
  )
}
