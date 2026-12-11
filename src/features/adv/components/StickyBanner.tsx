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
import { getSafeHttpUrl } from 'src/utils/UrlUtils'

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
    getSafeHttpUrl(ad.link) &&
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
      className="relative isolate flex h-11 shrink-0 items-center justify-center gap-2 px-2 text-white md:h-[39px] md:gap-3 md:px-3"
      style={{ background: ad.style.bg_color, color: ad.style.text_color }}>
      <a
        className="absolute inset-0 z-10"
        href={getSafeHttpUrl(ad.link) || undefined}
        target="_blank"
        rel="noopener sponsored noreferrer"
        onClick={onAdClick}
        title={ad.title}
        aria-label={ad.title}
      />
      <div className="flex min-w-0 flex-row items-center gap-2 md:gap-[22px]">
        <img
          src={ad.imageUrl}
          alt=""
          className="m-0 block h-3.5 w-auto max-w-16 shrink-0 object-contain md:h-4 md:max-w-none"
        />
        <span className="m-0 line-clamp-2 min-w-0 p-0 text-xs font-bold leading-tight md:line-clamp-none md:text-[15px]">
          {ad.title}
        </span>
      </div>
      <span
        className="max-w-[40%] shrink-0 truncate rounded bg-white px-2 py-1 text-[11px] font-semibold text-black md:max-w-none md:text-[13px]"
        style={{ background: ad.style.cta_bg_color, color: ad.style.cta_text_color }}>
        {ad.cta_text}
      </span>
      {ad.sponsored_by && (
        <span className="absolute bottom-0.5 right-1 text-[8px] opacity-70">{ad.sponsored_by}</span>
      )}
    </div>
  )
}
