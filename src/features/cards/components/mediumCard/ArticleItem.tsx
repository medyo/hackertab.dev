import { BiCommentDetail } from 'react-icons/bi'
import { MdAccessTime, MdWavingHand } from 'react-icons/md'
import {
  CardCompactCounter,
  CardItemWithActions,
  CardLink,
  PostMetadata,
  CardMetaItem,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

const ArticleItem = ({ item, selectedTag, analyticsTag }: BaseItemPropsType<Article>) => {
  const { listingMode } = useUserPreferences()

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={item}
      hasMetadata={listingMode === 'normal'}
      cardItem={
        <>
          <CardLink
            link={item.url}
            analyticsAttributes={{
              [Attributes.POINTS]: item.points_count,
              [Attributes.TRIGERED_FROM]: 'card',
              [Attributes.TITLE]: item.title,
              [Attributes.LINK]: item.url,
              [Attributes.SOURCE]: analyticsTag,
              [Attributes.LANGUAGE]: selectedTag?.value,
            }}>
            {listingMode === 'compact' && (
              <CardCompactCounter icon={<MdWavingHand />} value={item.points_count || 0} />
            )}
            <div>{item.title}</div>
          </CardLink>

          {listingMode === 'normal' && (
            <PostMetadata as="p">
              <CardMetaItem
                noWrap
                className="text-source-icon"
                iconClassName="text-inherit"
                icon={<MdWavingHand />}>
                {item.points_count || 0} claps
              </CardMetaItem>
              <CardMetaItem noWrap icon={<BiCommentDetail />}>
                {item.comments_count || 0} comments
              </CardMetaItem>
              <CardMetaItem noWrap icon={<MdAccessTime />}>
                {format(new Date(item.published_at))}
              </CardMetaItem>
            </PostMetadata>
          )}
        </>
      }
    />
  )
}

export default ArticleItem
