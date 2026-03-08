import { BiCommentDetail } from 'react-icons/bi'
import { CardItemWithActions, CardLink, CardMetaContainer, CardMetaItem } from 'src/components/Elements'

import { MdAccessTime } from 'react-icons/md'
import { ColoredLanguagesBadge } from 'src/components/Elements'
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
              <div className="counterWrapper">
                <AiTwotoneHeart />
                <span className="value">{item.points_count || 0}</span>
              </div>
            )}
            <div>{item.title}</div>
          </CardLink>

          {listingMode === 'normal' && (
            <>
              <CardMetaContainer as="p" layout="block">
                <CardMetaItem icon={<MdAccessTime />}>{format(new Date(item.published_at))}</CardMetaItem>
                <CardMetaItem icon={<BiCommentDetail />}>{item.comments_count || 0} comments</CardMetaItem>
                <CardMetaItem icon={<AiTwotoneHeart />}>{item.points_count || 0} reactions</CardMetaItem>
              </CardMetaContainer>
              <CardMetaContainer as="p">
                <ColoredLanguagesBadge languages={item.tags.slice(0, 3)} />
              </CardMetaContainer>
            </>
          )}
        </>
      }
    />
  )
}

export default ArticleItem
