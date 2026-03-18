import clsx from 'clsx'
import { useState } from 'react'
import { RiAdvertisementFill } from 'react-icons/ri'
import { CardMetaContainer, CardMetaItem } from 'src/components/Elements'
import { Ad, AdvBanner } from 'src/features/adv'
import { AdFeedItemData, BaseItemPropsType } from 'src/types'

export const AdvFeedItem = ({ className }: BaseItemPropsType<AdFeedItemData>) => {
  const [adMeta, setAdMeta] = useState<Ad | null>()

  return (
    <div className={clsx('relative w-full box-border snap-start p-4 flex flex-col', className)}>
      <AdvBanner
        feedDisplay={true}
        onAdLoaded={setAdMeta}
        loadingState={
          <div className="flex h-full w-full animate-pulse flex-col gap-4 p-0">
            <div className="h-[70%] w-full bg-placeholder-bg" />
            <div className="m-0 block h-[17px] w-full rounded bg-placeholder-bg" />
            <div className="mt-2 block h-3 w-full rounded bg-placeholder-bg" />
          </div>
        }
      />
      {adMeta && (
        <>
          {adMeta.company && adMeta.companyTagline && (
            <a
              className="m-0 flex flex-row p-0 text-base text-text-primary no-underline hover:text-primary-hover"
              href={adMeta.callToAction}>
              {[adMeta.company, adMeta.companyTagline].filter(Boolean).join(' - ')}
            </a>
          )}
          <CardMetaContainer>
            <CardMetaItem noWrap icon={<RiAdvertisementFill color="orange" size={16} />}>
              {adMeta.provider.title}
            </CardMetaItem>
          </CardMetaContainer>
        </>
      )}
    </div>
  )
}
