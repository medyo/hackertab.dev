import jsonPath from 'jsonpath'
import { useEffect, useMemo } from 'react'
import { useMediaQuery } from 'react-responsive'
import { useAdStore } from 'src/features/adv/stores/AdStore'
import type { StickyAd } from 'src/features/adv/types'
import { useAuth } from 'src/features/auth'
import { trackAdvOpen, trackAdvView } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { diffBetweenTwoDatesInDays } from 'src/utils/DateUtils'
import { getBrowserName, isProduction, isWebOrExtensionVersion } from 'src/utils/Environment'
import { getAppVersion } from 'src/utils/Os'

export const StickyBanner = () => {
  const { isConnected, user } = useAuth()
  const { userSelectedTags, cards, firstSeenDate } = useUserPreferences()
  const isMobile = useMediaQuery({ maxWidth: 767 })
  const { ads } = useAdStore()

  const ad =
    ads.length > 0 ? (ads.find((ad) => ad.type === 'sticky-ad') as StickyAd | undefined) : null

  const onAdClick = () => {
    if (ad?.id) {
      trackAdvOpen(ad.id, {
        source: 'header',
      })
    }
  }

  const userAttributes = useMemo(() => {
    return {
      platform: isWebOrExtensionVersion(),
      browser: getBrowserName(),
      version: getAppVersion() || '0.0.0',
      device: isMobile ? 'mobile' : 'desktop',
      environment: isProduction() ? 'prod' : 'dev',
      userTags: userSelectedTags.map((tag) => tag.label),
      cards: cards.map((card) => card.name),
      firstSeenDate,
      isConnected,
      isSupporter: user?.isSupporter || false,
      usageInDays: diffBetweenTwoDatesInDays(firstSeenDate, Date.now()),
    }
  }, [userSelectedTags, firstSeenDate, cards, user])

  const shouldShowAd =
    ad &&
    !user?.isSupporter &&
    (!ad.condition || jsonPath.query([userAttributes], ad.condition)?.length > 0)

  useEffect(() => {
    if (shouldShowAd) {
      trackAdvView(ad!.id, {
        source: 'header',
      })
    }
  }, [shouldShowAd])

  if (!shouldShowAd) {
    return null
  }

  return (
    <div
      className="relative flex items-center justify-center gap-3 px-3 py-2 text-white"
      style={{ background: ad.style.bg_color, color: ad.style.text_color }}
    >
      <a
        className="absolute inset-0 z-10"
        href={ad.link}
        target="_blank"
        rel="noopener sponsored noreferrer"
        onClick={onAdClick}
        title={ad.title}
        aria-label={ad.title}
      />
      <div className="flex flex-row items-center gap-[22px]">
        <img src={ad.imageUrl} alt="" className="m-0 block h-4 w-auto shrink-0" />
        <span className="m-0 p-0 text-[15px] font-bold">{ad.title}</span>
      </div>
      <span
        className="rounded bg-white px-2 py-1 text-[13px] font-semibold text-black"
        style={{ background: ad.style.cta_bg_color, color: ad.style.cta_text_color }}
      >
        {ad.cta_text}
      </span>
      {ad.sponsored_by && (
        <span className="absolute bottom-0.5 right-1 text-[8px] opacity-70">{ad.sponsored_by}</span>
      )}
    </div>
  )
}
