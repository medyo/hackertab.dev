import clsx from 'clsx'
import { useEffect } from 'react'
import { AdPlaceholder } from 'src/components/placeholders'
import { useRemoteConfigStore } from 'src/features/remoteConfig'
import { useUserPreferences } from 'src/stores/preferences'
import { isWebOrExtensionVersion } from 'src/utils/Environment'
import { useGetAd } from '../api/getAd'
import { useDelayedFlag } from '../hooks/useDelayedFlag'
import { Ad } from '../types'

type AdvBannerProps = {
  feedDisplay?: boolean
  onAdLoaded?: (ad: Ad | null) => void
  loadingState?: React.ReactNode
}

export const AdvBanner = ({ feedDisplay = false, loadingState, onAdLoaded }: AdvBannerProps) => {
  const { userSelectedTags } = useUserPreferences()
  const adsFetchDelayMs = useRemoteConfigStore((s) => s.adsFetchDelayMs)
  const delay = isWebOrExtensionVersion() === 'extension' ? adsFetchDelayMs : undefined
  const isReady = useDelayedFlag(delay)

  const {
    isSuccess,
    data: ad,
    isLoading,
    isError,
  } = useGetAd({
    keywords: userSelectedTags.map((tag) => tag.label.toLocaleLowerCase()),
    feed: true,
    config: {
      cacheTime: 0,
      staleTime: 0,
      enabled: isReady,
      useErrorBoundary: false,
    },
  })

  useEffect(() => {
    if (isSuccess && ad) {
      onAdLoaded?.(ad)
    }
  }, [ad])

  if (isLoading) {
    return loadingState || <AdPlaceholder />
  }

  if (isError || !ad) {
    return null
  }

  if (ad.largeImage) {
    return (
      <>
        <div
          className={clsx(
            'max-w-[420px]',
            feedDisplay && 'mb-3 w-full min-w-full [aspect-ratio:16/9]'
          )}
          style={
            {
              '--ad-dynamic-bg-image': `url(${ad.largeImage})`,
              '--ad-gradient-color': ad.backgroundColor,
            } as React.CSSProperties
          }
        >
          <a
            href={ad.link}
            className={clsx(
              "group relative box-border flex h-[190px] flex-row-reverse gap-4 overflow-hidden rounded-lg p-4 text-[14px] transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] [--gradient-direction:135deg] before:absolute before:inset-0 before:bg-[image:var(--ad-dynamic-bg-image)] before:bg-center before:bg-no-repeat before:bg-cover before:blur-[10px] before:content-[''] after:absolute after:inset-0 after:pointer-events-none after:z-0 after:bg-[linear-gradient(var(--gradient-direction),color-mix(in_srgb,var(--ad-gradient-color)_90%,transparent)_0%,color-mix(in_srgb,var(--ad-gradient-color)_60%,transparent)_100%)] after:content-[''] hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)] focus-within:-translate-y-0.5 focus-within:shadow-[0_8px_25px_rgba(0,0,0,0.15)] [&>*]:relative [&>*]:z-[1]",
              feedDisplay && 'h-full text-base'
            )}
          >
            <img
              className="z-[1] w-[45%] shrink-0 rounded-[10px] object-cover transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] [aspect-ratio:1] group-hover:w-1/4 group-hover:brightness-105 group-focus-within:w-1/4 group-focus-within:brightness-105"
              src={ad.largeImage}
            />
            <div
              className={clsx(
                'min-w-0 grow text-white [text-shadow:0_1px_hsla(0,0%,0%,0.2)] flex flex-col gap-[0.2em]',
                feedDisplay && 'gap-2'
              )}
            >
              <img
                className={clsx('max-w-[100px]', feedDisplay && 'max-w-[125px]')}
                src={ad.logo}
              />
              <div className="font-medium leading-[1.35]">{ad.companyTagline}</div>
              <div className="w-[18em] translate-y-[-8px] overflow-hidden text-[0.875em] leading-[1.35] opacity-0 transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:delay-100">
                {ad.description}
              </div>
              <div className="absolute bottom-0 max-w-fit cursor-pointer rounded bg-white px-4 py-2 text-[0.875em] font-semibold text-[#111] transition-colors duration-300">
                {ad.callToAction + ' ↗'}
              </div>
            </div>
          </a>
        </div>
        {ad.viewUrl &&
          ad.viewUrl
            .split('||')
            .map((viewUrl, i) => (
              <img
                key={i}
                src={viewUrl.replace('[timestamp]', `${Math.round(Date.now() / 10000) | 0}`)}
                className="hidden"
                alt=""
              />
            ))}
      </>
    )
  }

  return (
    <>
      <div
        className={clsx(
          "relative mx-auto flex max-w-[330px] items-center justify-center font-[-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen-Sans,Ubuntu,Cantarell,'Helvetica Neue',Helvetica,Arial,sans-serif] z-0",
          feedDisplay ? 'flex-1 flex-col' : 'flex-row'
        )}
      >
        <a
          href={ad.link}
          className="m-0 block leading-none text-[inherit] no-underline hover:text-[inherit]"
          target="_blank"
          rel="noopener sponsored noreferrer"
          title={ad.title}
        >
          <img
            src={ad.imageUrl}
            alt={ad.title}
            height={!feedDisplay ? '100' : '200'}
            width={!feedDisplay ? '130' : '260'}
            className="border-0"
          />
        </a>

        <a
          href={ad.link}
          className="mb-4 block p-2.5 text-left text-[13px] leading-[1.5] text-[inherit] no-underline hover:text-[inherit]"
          target="_blank"
          rel="noopener sponsored noreferrer"
        >
          {ad.description}
        </a>

        {!feedDisplay && (
          <a
            href={ad.provider.link}
            className="absolute bottom-0 right-0 block rounded-tl-[3px] bg-inherit px-2 py-1.5 text-center text-[8px] font-semibold uppercase leading-none tracking-[0.5px] text-[inherit] no-underline"
            target="_blank"
            rel="noopener sponsored noreferrer"
          >
            {ad.provider.title}
          </a>
        )}
      </div>
      {ad.viewUrl &&
        ad.viewUrl
          .split('||')
          .map((viewUrl, i) => (
            <img
              key={i}
              src={viewUrl.replace('[timestamp]', `${Math.round(Date.now() / 10000) | 0}`)}
              className="hidden"
              alt=""
            />
          ))}
    </>
  )
}
