import clsx from 'clsx'
import jsonPath from 'jsonpath'
import { useEffect } from 'react'
import { useAdUserAttributes } from 'src/features/adv/hooks/useAdUserAttributes'
import { useAdStore } from 'src/features/adv/stores/AdStore'
import { useClosedCampaignStore } from 'src/features/adv/stores/ClosedCampaignStore'
import type { StickyAd } from 'src/features/adv/types'
import { useAuth } from 'src/features/auth'
import { trackAdvOpen, trackAdvView } from 'src/lib/analytics'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'

export const StickyBanner = () => {
  const { user } = useAuth()
  const userAttributes = useAdUserAttributes()
  const { ads } = useAdStore()
  const { closedCampaignIds, closeCampaign } = useClosedCampaignStore()

  const ad = ads.find(
    (item): item is StickyAd => item.type === 'sticky-ad' && !closedCampaignIds.includes(item.id)
  )
  const dismissible = ad?.dismissible !== false

  const onAdClick = () => {
    if (ad?.id) {
      trackAdvOpen(ad.id, {
        source: 'header',
      })
    }
  }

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
  }, [shouldShowAd, ad?.id])

  if (!shouldShowAd) {
    return null
  }

  return (
    <div
      className={clsx(
        'relative isolate flex h-11 shrink-0 items-center justify-center gap-2 px-2 text-white md:h-[39px] md:gap-3 md:px-3',
        dismissible && 'pr-12 md:pr-12'
      )}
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
        <span className={clsx(
          'absolute bottom-0.5 text-[8px] opacity-70',
          dismissible ? 'right-12' : 'right-1'
        )}>{ad.sponsored_by}</span>
      )}
      {dismissible && (
        <button
          type="button"
          aria-label={`Dismiss ${ad.title}`}
          data-campaign-close={ad.id}
          className="absolute right-0 top-0 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-inherit hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-current md:h-[39px]"
          onClick={() => closeCampaign(ad.id)}>
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  )
}
