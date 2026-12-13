import { BiCommentDetail } from 'react-icons/bi'
import { MdAccessTime } from 'react-icons/md'
import { VscTriangleUp } from 'react-icons/vsc'
import {
  CardItemWithActions,
  CardCompactCounter,
  CardLink,
  PostMetadata,
  CardMetaItem,
  ClickableItem,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

const ArticleItem = ({ item, analyticsTag }: BaseItemPropsType<Article>) => {
  const { listingMode } = useUserPreferences()

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={item}
      hasMetadata={listingMode === 'normal'}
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
                  className="!text-[#a91916]"
                  icon={<VscTriangleUp color="#a91916" />}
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
                className="!text-[#a91916]"
                icon={<VscTriangleUp color="#a91916" />}>
                {item.points_count} points
              </CardMetaItem>
              <CardMetaItem
                noWrap
                title={new Date(item.published_at).toUTCString()}
                icon={<MdAccessTime />}>
                {format(new Date(item.published_at))}
              </CardMetaItem>
              <ClickableItem
                link={item.canonical_url || item.url}
                className="mb-1 mr-4 whitespace-nowrap text-xs text-text-secondary no-underline"
                analyticsAttributes={{
                  [Attributes.POINTS]: item.points_count,
                  [Attributes.TRIGERED_FROM]: 'card',
                  [Attributes.TITLE]: `${item.title} comments`,
                  [Attributes.LINK]: item.canonical_url,
                  [Attributes.SOURCE]: analyticsTag,
                }}>
                <BiCommentDetail className="mr-1.5 inline-block align-[-0.125em]" /> {item.comments_count}{' '}
                comments
              </ClickableItem>
            </PostMetadata>
          )}
        </>
      }
    />
  )
}

export default ArticleItem
