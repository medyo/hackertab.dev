import { Suspense, useState } from 'react'
import { SUPPORTED_CARDS } from 'src/config/supportedCards'
import { DesktopBreakpoint } from 'src/providers/DesktopBreakpoint'
import { MobileBreakpoint } from 'src/providers/MobileBreakpoint'
import { useUserPreferences } from 'src/stores/preferences'
import { MobileSourceNavigation } from '../Elements'
import { MobileCards } from './MobileCards'
import { ScrollCardsNavigator } from './ScrollCardsNavigator'
import { lazyImport } from 'src/utils/lazyImport'

const { DesktopCards } = lazyImport(() => import('./DesktopCards'), 'DesktopCards')

export const CardsLayout = () => {
  const { cards, userCustomCards } = useUserPreferences()
  const [selectedCard, setSelectedCard] = useState(cards[0])
  const [cardsContainer, setCardsContainer] = useState<HTMLDivElement | null>(null)
  const availableCards = [...SUPPORTED_CARDS, ...userCustomCards]
  const validCards = cards.filter((card) =>
    availableCards.some((availableCard) => availableCard.value === card.name)
  )
  const activeCard = validCards.find((card) => card.name === selectedCard?.name) || validCards[0]
  return (
    <>
      {activeCard && (
        <MobileSourceNavigation selectedCard={activeCard} setSelectedCard={setSelectedCard} />
      )}
      <ScrollCardsNavigator container={cardsContainer} />
      <DesktopBreakpoint>
        <Suspense fallback={null}>
          <DesktopCards
            cards={cards}
            userCustomCards={userCustomCards}
            onContainerChange={setCardsContainer}
          />
        </Suspense>
      </DesktopBreakpoint>
      <MobileBreakpoint>
        <div
          data-cards-container="true"
          className="cards-track relative box-border flex min-h-0 flex-1 flex-nowrap gap-[var(--cards-gap)] overflow-y-hidden pt-2 [scroll-snap-type:x_mandatory] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="h-full" data-card-wrapper>
            {activeCard && <MobileCards selectedCard={activeCard} />}
          </div>
        </div>
      </MobileBreakpoint>
    </>
  )
}
