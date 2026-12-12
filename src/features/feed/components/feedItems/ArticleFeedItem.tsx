import { MdAccessTime } from 'react-icons/md'
import { CardItemWithActions, CardMetaContainer, CardMetaItem } from 'src/components/Elements'
import { useUserPreferences } from 'src/stores/preferences'
import { ArticleFeedItemData, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'
import { FeedItemHeader } from '../FeedItemHeader'
import { FeedItemSource } from '../FeedItemSource'

export const ArticleFeedItem = (props: BaseItemPropsType<ArticleFeedItemData>) => {
  const { item, analyticsTag, className } = props
  const { listingMode } = useUserPreferences()

  return (
    <div className={className}>
      <CardItemWithActions
        source={analyticsTag}
        item={item}
        containerClassName="flex-1 p-2"
        cardItem={
          <>
            <FeedItemHeader {...item} />
            {listingMode === 'compact' && (
              <CardMetaContainer>
                <CardMetaItem noWrap className="inline-flex items-center gap-1">
                  <FeedItemSource source={item.source} />
                </CardMetaItem>
              </CardMetaContainer>
            )}
            {listingMode === 'normal' && (
              <CardMetaContainer>
                <CardMetaItem noWrap className="inline-flex items-center gap-1">
                  <FeedItemSource source={item.source} />
                </CardMetaItem>
                <CardMetaItem noWrap title={new Date(item.date).toUTCString()} icon={<MdAccessTime />}>
                  {format(new Date(item.date))}
                </CardMetaItem>
              </CardMetaContainer>
            )}
          </>
        }
      />
    </div>
  )
}
