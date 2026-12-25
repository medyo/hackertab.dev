import clsx from 'clsx'
import { LuArrowUpRight } from 'react-icons/lu'
import { AdPlaceholder } from 'src/components/placeholders'
import { trackAdvOpen } from 'src/lib/analytics'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'
import { useAdStore } from '../stores/AdStore'
import type { Ad } from '../types'

type BannerAd = Extract<Ad, { type: 'small-img' | 'large-img' }>

type AdvBannerProps = {
  feedDisplay?: boolean
  loadingState?: React.ReactNode
}

export const AdvBanner = ({ feedDisplay = false, loadingState }: AdvBannerProps) => {
  const { ads, isLoading } = useAdStore()
  const ad = ads.find((item): item is BannerAd => item.type === 'small-img' || item.type === 'large-img')
  const adLink = ad?.link ? getSafeHttpUrl(ad.link) : null

  const onAdClick = () => {
    if (ad?.id) {
      trackAdvOpen(ad.id, { source: feedDisplay ? 'feed' : 'card' })
    }
  }

  if (isLoading) {
    return <>{loadingState || <AdPlaceholder />}</>
  }

  if (!ad || !adLink) {
    return null
  }

  if (ad.type === 'large-img') {
    return (
      <a
        onClick={onAdClick}
        href={adLink}
        target="_blank"
        rel="noopener sponsored noreferrer"
        title={ad.title}
        className={clsx('block w-full hover:opacity-80', feedDisplay && 'md:h-full md:flex-1')}>
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className={clsx(
            'mx-auto block max-h-32 max-w-full rounded-lg md:max-h-none object-contain',
            feedDisplay ? 'w-full md:h-full' : ''
          )}
        />
      </a>
    )
  }

  if (ad.type === 'small-img') {
    return (
      <div
        className={clsx(
          'relative isolate flex w-full flex-row items-center overflow-hidden rounded-lg p-2 transition-opacity hover:opacity-90 md:items-stretch md:p-3',
          feedDisplay ? 'md:min-h-48 md:flex-1 md:flex-col' : 'md:min-h-28'
        )}
        style={{ background: ad.style.bg_color, color: ad.style.text_color }}>
        <a
          href={adLink}
          onClick={onAdClick}
          target="_blank"
          rel="noopener sponsored noreferrer"
          title={ad.title}
          className="absolute inset-0 z-10"
          aria-label={ad.title}
        />
        <div className={clsx('shrink-0', feedDisplay && 'md:relative md:min-h-48 md:flex-1')}>
          <img
            src={ad.imageUrl}
            alt={ad.title}
            className={clsx(
              'h-16 w-16 rounded-lg',
              feedDisplay
                ? 'object-contain md:absolute md:inset-0 md:h-full md:w-full'
                : 'object-contain md:h-24 md:w-28'
            )}
          />
        </div>
        <div
          className={clsx(
            'flex min-w-0 flex-1 flex-col justify-center gap-1 py-1 pl-2 pb-3 md:gap-2 md:p-2',
            feedDisplay && 'md:flex-none'
          )}>
          {ad.logoUrl && (
            <img src={ad.logoUrl} alt="" className="h-4 max-w-24 object-contain md:h-5" />
          )}
          <p className="m-0 line-clamp-2 text-xs font-bold leading-snug md:line-clamp-none md:text-sm">
            {ad.description}
          </p>
          <span
            className="inline-flex max-w-full w-fit items-center gap-1 rounded px-2 py-1 text-xs font-semibold"
            style={{ background: ad.style.cta_bg_color, color: ad.style.cta_text_color }}>
            <LuArrowUpRight className="shrink-0" />
            <span className="truncate">{ad.cta_text}</span>
          </span>
        </div>
        {ad.sponsored_by && (
          <span className="absolute bottom-1 right-2 text-[10px] opacity-70">
            {ad.sponsored_by}
          </span>
        )}
      </div>
    )
  }

  return null
}
