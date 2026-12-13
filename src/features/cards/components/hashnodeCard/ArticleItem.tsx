import { BiCommentDetail } from 'react-icons/bi'
import {
  CardCompactCounter,
  CardItemWithActions,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  PostMetadata,
  ColoredLanguagesBadge,
} from 'src/components/Elements'

import { MdAccessTime } from 'react-icons/md'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

import { AiTwotoneHeart } from 'react-icons/ai'
import { Attributes } from 'src/lib/analytics'

const ArticleItem = (props: BaseItemPropsType<Article>) => {
  const { item, selectedTag, analyticsTag } = props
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
              <CardCompactCounter icon={<AiTwotoneHeart />} value={item.points_count || 0} />
            )}
            <div>{item.title}</div>
          </CardLink>

          {listingMode === 'normal' && (
            <>
              <PostMetadata as="p" layout="block">
                <CardMetaItem icon={<MdAccessTime />}>{format(new Date(item.published_at))}</CardMetaItem>
                <CardMetaItem icon={<BiCommentDetail />}>{item.comments_count || 0} comments</CardMetaItem>
                <CardMetaItem icon={<AiTwotoneHeart />}>{item.points_count || 0} reactions</CardMetaItem>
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
  )
}

export default ArticleItem
