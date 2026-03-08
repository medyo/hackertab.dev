import { useState } from 'react'
import { DesktopBreakpoint } from 'src/providers/DesktopBreakpoint'
import { MobileBreakpoint } from 'src/providers/MobileBreakpoint'
import { useUserPreferences } from 'src/stores/preferences'
import { BottomNavigation } from '../Elements'
import { DesktopCards } from './DesktopCards'
import { MobileCards } from './MobileCards'
import { ScrollCardsNavigator } from './ScrollCardsNavigator'

export const CardsLayout = () => {
  const { cards, userCustomCards } = useUserPreferences()
  const [selectedCard, setSelectedCard] = useState(cards[0])
  return (
    <>
      <ScrollCardsNavigator />
      <DesktopBreakpoint>
        <DesktopCards cards={cards} userCustomCards={userCustomCards} />
      </DesktopBreakpoint>
      <MobileBreakpoint>
        <div
          data-cards-container="true"
          className="relative box-border flex h-full flex-1 flex-nowrap gap-[var(--cards-gap)] overflow-y-hidden pt-5 [scroll-snap-type:x_mandatory] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:min-w-0 [&>*]:flex-[0_0_calc((100%_-_(var(--visible-cards)_*_var(--cards-gap)))_/_var(--visible-cards))]">
          <MobileCards selectedCard={selectedCard} />
        </div>
      </MobileBreakpoint>
      <BottomNavigation selectedCard={selectedCard} setSelectedCard={setSelectedCard} />
    </>
  )
}
