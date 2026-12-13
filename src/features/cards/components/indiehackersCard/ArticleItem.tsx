import { BiCommentDetail } from 'react-icons/bi'
import { FaChevronUp } from 'react-icons/fa'
import { MdAccessTime } from 'react-icons/md'
import { VscTriangleUp } from 'react-icons/vsc'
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

export const ArticleItem = (props: BaseItemPropsType<Article>) => {
  const { item, analyticsTag } = props
  const { listingMode } = useUserPreferences()

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={item}
      hasMetadata={listingMode === 'normal'}
      key={item.id}
      cardItem={
        <>
          <p className="m-0 flex flex-row p-0 text-base text-text-primary no-underline">
            <CardLink
              link={item.url}
              analyticsAttributes={{
                [Attributes.POINTS]: item.points_count,
                [Attributes.TRIGERED_FROM]: 'card',
                [Attributes.TITLE]: item.title,
                [Attributes.LINK]: item.url,
                [Attributes.SOURCE]: analyticsTag,
              }}>
              {listingMode === 'compact' && (
                <CardCompactCounter
                  className="!text-[#4799eb]"
                  icon={<VscTriangleUp color="#4799eb" />}
                  value={item.points_count}
                />
              )}

              <span>{item.title}</span>
            </CardLink>
          </p>
          {listingMode === 'normal' && (
            <PostMetadata>
              <CardMetaItem
                noWrap
                className="!text-[#4799eb]"
                icon={<FaChevronUp color="#4799eb" />}>
                {item.points_count} points
              </CardMetaItem>
              <CardMetaItem noWrap icon={<MdAccessTime />}>
                {format(new Date(item.published_at))}
              </CardMetaItem>
              <CardMetaItem noWrap icon={<BiCommentDetail />}>
                {item.comments_count} comments
              </CardMetaItem>
            </PostMetadata>
          )}
        </>
      }
    />
  )
}
