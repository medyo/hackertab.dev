import clsx from 'clsx'
import { AdvBanner } from 'src/features/adv'
import { AdFeedItemData, BaseItemPropsType } from 'src/types'

export const AdvFeedItem = ({ className }: BaseItemPropsType<AdFeedItemData>) => (
  <div
    className={clsx('relative box-border flex w-full snap-start flex-col p-2 md:p-4', className)}
  >
    <AdvBanner
      feedDisplay
      loadingState={
        <div className="flex h-24 w-full animate-pulse flex-row items-center gap-3 p-0 md:h-full md:min-h-48 md:flex-col md:items-stretch md:gap-4">
          <div className="h-16 w-16 shrink-0 bg-placeholder-bg md:h-[70%] md:w-full" />
          <div className="m-0 block h-[17px] flex-1 rounded bg-placeholder-bg md:w-full md:flex-none" />
          <div className="mt-2 hidden h-3 w-full rounded bg-placeholder-bg md:block" />
        </div>
      }
    />
  </div>
)
