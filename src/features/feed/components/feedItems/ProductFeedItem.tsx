import { SiProducthunt } from 'react-icons/si'
import { VscTriangleUp } from 'react-icons/vsc'
import { CardItemWithActions, CardMetaContainer, CardMetaItem, PostMetadata } from 'src/components/Elements'
import { useUserPreferences } from 'src/stores/preferences'
import { BaseItemPropsType, ProductHuntFeedItemData } from 'src/types'
import { FeedItemHeader } from '../FeedItemHeader'
import { FeedItemSource } from '../FeedItemSource'

export const ProductFeedItem = (props: BaseItemPropsType<ProductHuntFeedItemData>) => {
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
            <FeedItemHeader {...item} source="producthunt" />
            <CardMetaContainer>{item.tagline && <CardMetaItem noWrap>{item.tagline}</CardMetaItem>}</CardMetaContainer>
            {listingMode === 'compact' && (
              <PostMetadata>
                <CardMetaItem noWrap icon={<SiProducthunt color="#D65736" />}>
                  Product Hunt
                </CardMetaItem>
              </PostMetadata>
            )}
            {listingMode === 'normal' && (
              <PostMetadata>
                <CardMetaItem noWrap className="inline-flex items-center gap-1">
                  <FeedItemSource source={'producthunt'} />
                </CardMetaItem>
                <CardMetaItem noWrap icon={<VscTriangleUp />}>{item.votes_count || 0} upvotes</CardMetaItem>
              </PostMetadata>
            )}
          </>
        }
      />
    </div>
  )
}
