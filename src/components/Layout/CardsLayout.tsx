import { Suspense, useState } from 'react'
import { DesktopBreakpoint } from 'src/providers/DesktopBreakpoint'
import { MobileBreakpoint } from 'src/providers/MobileBreakpoint'
import { useUserPreferences } from 'src/stores/preferences'
import { BottomNavigation } from '../Elements'
import { MobileCards } from './MobileCards'
import { ScrollCardsNavigator } from './ScrollCardsNavigator'
import { lazyImport } from 'src/utils/lazyImport'

const { DesktopCards } = lazyImport(() => import('./DesktopCards'), 'DesktopCards')

export const CardsLayout = () => {
  const { cards, userCustomCards } = useUserPreferences()
  const [selectedCard, setSelectedCard] = useState(cards[0])
  return (
    <>
      <ScrollCardsNavigator />
      <DesktopBreakpoint>
        <Suspense fallback={null}>
          <DesktopCards cards={cards} userCustomCards={userCustomCards} />
        </Suspense>
      </DesktopBreakpoint>
      <MobileBreakpoint>
        <div
          data-cards-container="true"
          className="cards-track relative box-border flex h-full flex-1 flex-nowrap gap-[var(--cards-gap)] overflow-y-hidden pt-5 [scroll-snap-type:x_mandatory] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="h-full" data-card-wrapper>
            <MobileCards selectedCard={selectedCard} />
          </div>
        </div>
      </MobileBreakpoint>
      <BottomNavigation selectedCard={selectedCard} setSelectedCard={setSelectedCard} />
    </>
  )
}
