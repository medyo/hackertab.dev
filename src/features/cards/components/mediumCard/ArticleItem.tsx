import { BiCommentDetail } from 'react-icons/bi'
import { MdAccessTime, MdWavingHand } from 'react-icons/md'
import { CardItemWithActions, CardLink, CardMetaContainer, CardMetaItem } from 'src/components/Elements'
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
                <MdWavingHand />
                <span className="value">{item.points_count || 0}</span>
              </div>
            )}
            <div>{item.title}</div>
          </CardLink>

          {listingMode === 'normal' && (
            <CardMetaContainer as="p">
              <CardMetaItem
                noWrap
                className="text-black dark:text-white"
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
            </CardMetaContainer>
          )}
        </>
      }
    />
  )
}

export default ArticleItem
