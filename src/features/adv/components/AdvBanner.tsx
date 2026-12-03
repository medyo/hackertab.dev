import clsx from 'clsx'
import { LuArrowUpRight } from 'react-icons/lu'
import { AdPlaceholder } from 'src/components/placeholders'
import { trackAdvOpen } from 'src/lib/analytics'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'
import { useAdStore } from '../stores/AdStore'

type AdvBannerProps = {
  feedDisplay?: boolean
  loadingState?: React.ReactNode
}

export const AdvBanner = ({ feedDisplay = false, loadingState }: AdvBannerProps) => {
  const { ads, isLoading } = useAdStore()
  const ad = ads.find((item) => item.type !== 'sticky-ad')
  const adLink = getSafeHttpUrl(ad?.link)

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
        className={clsx('block w-full hover:opacity-80', feedDisplay && 'h-full')}
      >
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className={clsx(
            'mx-auto block max-w-full rounded-lg object-contain',
            feedDisplay && 'h-full w-full object-cover'
          )}
        />
      </a>
    )
  }

  if (ad.type === 'small-img') {
    return (
      <div
        className={clsx(
          'relative flex w-full overflow-hidden rounded-lg p-3 transition-opacity hover:opacity-90',
          feedDisplay ? 'min-h-48 flex-col' : 'min-h-28 flex-row'
        )}
        style={{ background: ad.style.bg_color, color: ad.style.text_color }}
      >
        <a
          href={adLink}
          onClick={onAdClick}
          target="_blank"
          rel="noopener sponsored noreferrer"
          title={ad.title}
          className="absolute inset-0 z-10"
          aria-label={ad.title}
        />
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className={clsx(
            'shrink-0 rounded-lg object-contain',
            feedDisplay ? 'h-28 w-full' : 'h-24 w-28'
          )}
        />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-2">
          {ad.logoUrl && <img src={ad.logoUrl} alt="" className="h-5 max-w-24 object-contain" />}
          <p className="m-0 text-sm font-bold leading-snug">{ad.description}</p>
          <span
            className="inline-flex w-fit items-center gap-1 rounded px-2 py-1 text-xs font-semibold"
            style={{ background: ad.style.cta_bg_color, color: ad.style.cta_text_color }}
          >
            <LuArrowUpRight /> {ad.cta_text}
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
