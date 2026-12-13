import { VscRepoForked, VscStarFull } from 'react-icons/vsc'
import {
  CardItemWithActions,
  CardMetaContainer,
  CardMetaItem,
  PostMetadata,
  ColoredLanguagesBadge,
} from 'src/components/Elements'
import { useUserPreferences } from 'src/stores/preferences'
import { BaseItemPropsType, GithubFeedItemData } from 'src/types'
import { FeedItemHeader } from '../FeedItemHeader'
import { FeedItemSource } from '../FeedItemSource'

function numberWithCommas(x: number | string) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export const RepoFeedItem = (props: BaseItemPropsType<GithubFeedItemData>) => {
  const { item, analyticsTag, className } = props
  const { listingMode } = useUserPreferences()
  const repoOwner = item.url.split('/')[3]
  return (
    <div className={className}>
      <CardItemWithActions
        source={analyticsTag}
        item={item}
        hasMetadata={listingMode === 'normal'}
        containerClassName="flex-1 p-2"
        cardItem={
          <>
            <FeedItemHeader
              {...item}
              source="github"
              fallbackImage={
                <div className="mb-3 flex w-full flex-col items-center justify-center gap-3 rounded border-b-[12px] border-b-green-600 bg-card-bg p-0 object-cover [aspect-ratio:16/9]">
                  <img src={`https://github.com/${repoOwner}.png?size=128`} className="size-16 rounded" />
                  <p className="m-0 p-0 text-center text-[1.4rem] text-card-header-fg">{item.title}</p>
                  <p className="m-0 max-h-[3em] overflow-hidden px-3 text-center text-[0.9rem] leading-6 text-text-primary">
                    {item.description}
                  </p>
                  <div className="flex flex-row gap-2 text-sm">
                    <p className="m-0 p-0">
                      <VscStarFull className="inline-block align-[-0.125em]" />{' '}
                      {numberWithCommas(item.stars || 0)} stars
                    </p>
                    <p className="m-0 p-0">
                      <VscRepoForked className="inline-block align-[-0.125em]" />{' '}
                      {numberWithCommas(item?.forks || 0)} forks
                    </p>
                  </div>
                </div>
              }
            />

            {listingMode === 'normal' && (
              <>
                <PostMetadata>
                  <CardMetaItem noWrap className="inline-flex items-center gap-1">
                    <FeedItemSource source={'github'} />
                  </CardMetaItem>
                  {item.stars && (
                    <CardMetaItem noWrap icon={<VscStarFull />}>
                      {numberWithCommas(item.stars || 0)} stars
                    </CardMetaItem>
                  )}
                  {item.stars_in_range && (
                    <CardMetaItem noWrap icon={<VscStarFull />}>
                      {numberWithCommas(item.stars_in_range || 0)} stars today
                    </CardMetaItem>
                  )}
                  <CardMetaItem noWrap icon={<VscRepoForked />}>
                    {numberWithCommas(item?.forks || 0)} forks
                  </CardMetaItem>
                </PostMetadata>
                {item.tags?.length > 0 && (
                  <CardMetaContainer className="post-tags">
                    <ColoredLanguagesBadge languages={item.tags} />
                  </CardMetaContainer>
                )}
              </>
            )}
          </>
        }
      />
    </div>
  )
}
