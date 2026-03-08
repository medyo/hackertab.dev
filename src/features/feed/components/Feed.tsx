import useInfiniteScroll from 'react-infinite-scroll-hook'
import { PropagateLoader } from 'react-spinners'
import { useGetFeed } from 'src/features/cards'
import { trackFeedScroll } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { FeedItemData } from 'src/types'
import { FeedItem } from './feedItems/FeedItem'

const FEED_LAYOUT_CLASS =
  'grid grid-cols-1 gap-4 ml-[1%] pr-[1%] [scroll-margin-top:12px] md:grid-cols-2 min-[1025px]:grid-cols-3 [&>*]:box-border [&>*]:max-w-full [&>*]:overflow-hidden'
const FEED_ITEM_CLASS =
  'flex rounded-[10px] border border-card-border bg-card-bg transition-all duration-200 ease-in-out hover:scale-[1.01] hover:opacity-90 shadow-[0_0_12px_var(--card-border-color)] dark:shadow-none'
const FEED_SCROLLBAR_CLASS =
  '[scrollbar-color:var(--scrollbar-accent-color)_var(--scrollbar-background-color)] [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-accent-color)] [&::-webkit-scrollbar-thumb:hover]:bg-card-header-fg'

export const Feed = () => {
  const { userSelectedTags } = useUserPreferences()
  const {
    data: feed,
    isLoading,
    isInitialLoading,
    hasNextPage,
    isError,
    error,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetFeed({
    tags: userSelectedTags.map((tag) => tag.label.toLocaleLowerCase()),
    config: {
      select: (data) => {
        return {
          ...data,
          pages: data.pages.map((page, pageIndex) => {
            const items = page.data
            const result: FeedItemData[] = []
            items.forEach((item, index) => {
              if (pageIndex == 0 && index === 3) {
                result.push({ type: 'ad', id: `ad-${pageIndex}-${index}` })
              }
              result.push(item)
            })

            return {
              ...page,
              data: result,
            }
          }),
        }
      },
    },
  })

  const [infiniteRef, { rootRef }] = useInfiniteScroll({
    loading: isLoading,
    hasNextPage: Boolean(hasNextPage),
    onLoadMore: () => {
      fetchNextPage()
      trackFeedScroll()
    },
    disabled: Boolean(error),
    rootMargin: '0px 0px 100% 0px',
  })

  if (isInitialLoading) {
    return (
      <div className={FEED_LAYOUT_CLASS}>
        {Array.from({
          length: 10,
        }).map((_, index) => (
          <div className={FEED_ITEM_CLASS} key={`loading-${index}`}>
            <div className="flex min-h-[360px] w-full animate-pulse flex-col gap-4 p-3">
              <div className="h-[70%] w-full border border-placeholder-border bg-placeholder-bg" />
              <div className="m-0 block h-[17px] w-full rounded bg-placeholder-bg" />
              <div className="mt-2 block h-3 w-full rounded bg-placeholder-bg" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className={`${FEED_LAYOUT_CLASS} ${FEED_SCROLLBAR_CLASS}`}
      style={{ overflow: 'auto', maxHeight: '100%' }}>
      {(feed?.pages.flatMap((page) => page.data) || []).map((article, index) => {
        return (
          <FeedItem
            item={article}
            key={article.id}
            analyticsTag={'feed'}
            className={FEED_ITEM_CLASS}
          />
        )
      })}
      {hasNextPage && (
        <div className="col-[1/-1] mb-5 flex flex-col items-center justify-center py-4" ref={infiniteRef}>
          <PropagateLoader color={'#A9B2BD'} loading={true} size={8} />
        </div>
      )}
      {isFetchingNextPage && isError && <div>Error while loading more pages</div>}
    </div>
  )
}
