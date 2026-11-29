import clsx from 'clsx'
import { AdvBanner } from 'src/features/adv'
import { AdFeedItemData, BaseItemPropsType } from 'src/types'

export const AdvFeedItem = ({ className }: BaseItemPropsType<AdFeedItemData>) => (
  <div className={clsx('relative box-border flex w-full snap-start flex-col p-4', className)}>
    <AdvBanner
      feedDisplay
      loadingState={
        <div className="flex h-full min-h-48 w-full animate-pulse flex-col gap-4 p-0">
          <div className="h-[70%] w-full bg-placeholder-bg" />
          <div className="m-0 block h-[17px] w-full rounded bg-placeholder-bg" />
          <div className="mt-2 block h-3 w-full rounded bg-placeholder-bg" />
        </div>
      }
    />
  </div>
)
