import { AiOutlineLike } from 'react-icons/ai'
import { BiCommentDetail } from 'react-icons/bi'
import { MdAccessTime } from 'react-icons/md'
import {
  CardItemWithActions,
  CardCompactCounter,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  PostMetadata,
  ColoredLanguagesBadge,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

const ArticleItem = (props: BaseItemPropsType<Article>) => {
  const { item, analyticsTag } = props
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
              [Attributes.TRIGERED_FROM]: 'card',
              [Attributes.POINTS]: item.points_count,
              [Attributes.TITLE]: item.title,
              [Attributes.LINK]: item.url,
              [Attributes.SOURCE]: analyticsTag,
            }}>
            {listingMode === 'compact' && (
              <CardCompactCounter icon={<AiOutlineLike />} value={item.points_count} />
            )}
            <div>{item.title}</div>
          </CardLink>

          {listingMode === 'normal' && (
            <>
              <PostMetadata as="p" layout="block">
                <CardMetaItem icon={<MdAccessTime />}>{format(new Date(item.published_at))}</CardMetaItem>
                <CardMetaItem icon={<BiCommentDetail />}>{item.comments_count} comments</CardMetaItem>
                <CardMetaItem icon={<AiOutlineLike />}>{item.points_count} reactions</CardMetaItem>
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
