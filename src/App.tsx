import clsx from 'clsx'
import { useEffect, useLayoutEffect } from 'react'
import { DNDLayout } from 'src/components/Layout'
import {
  identifyAdvBlocked,
  setupAnalytics,
  setupIdentification,
  trackPageView,
} from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { AppContentLayout } from './components/Layout'
import { verifyAdvStatus } from './features/adv/utils/status'
import { lazyImport } from './utils/lazyImport'
const { OnboardingModal } = lazyImport(() => import('src/features/onboarding'), 'OnboardingModal')

const intersectionCallback = (entries: IntersectionObserverEntry[]) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      document.documentElement.classList.remove('dndState')
    } else {
      document.documentElement.classList.add('dndState')
    }
  })
}

export const App = () => {
  const {
    maxVisibleCards,
    onboardingCompleted,
    setAdvStatus,
    isDNDModeActive,
    layout,
    DNDDuration,
    setDNDDuration,
  } = useUserPreferences()

  useLayoutEffect(() => {
    document.documentElement.style.setProperty('--user-cards-count', maxVisibleCards.toString())
  }, [maxVisibleCards])

  useEffect(() => {
    setupAnalytics()
    setupIdentification()
    const adVerifier = async () => {
      const status = await verifyAdvStatus()
      setAdvStatus(status)
      identifyAdvBlocked(status)
    }
    adVerifier()
  }, [])

  useEffect(() => {
    trackPageView('home', isDNDModeActive())
    if (!isDNDModeActive() && DNDDuration !== 'never') {
      setDNDDuration('never')
    }
  }, [DNDDuration, isDNDModeActive, setDNDDuration])

  useLayoutEffect(() => {
    let dndContent = document.querySelector('.DNDContent')
    let observer = new IntersectionObserver(intersectionCallback, {
      threshold: 0.1,
    })

    if (dndContent) {
      observer.observe(dndContent)
    } else {
      document.documentElement.classList.remove('dndState')
    }

    return () => {
      observer.disconnect()
    }
  }, [DNDDuration])

  return (
    <>
      {!onboardingCompleted && <OnboardingModal />}
      <div
        className={clsx(
          'flex h-screen flex-col overflow-y-scroll [scroll-snap-type:y_mandatory] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:snap-end',
          layout === 'cards'
            ? 'md:mx-[1%]'
            : 'md:mt-[1%] md:shadow-[0_-10px_20px_-15px_var(--card-border-color)]'
        )}>
        {isDNDModeActive() && <DNDLayout />}
        <AppContentLayout />
      </div>
    </>
  )
}
