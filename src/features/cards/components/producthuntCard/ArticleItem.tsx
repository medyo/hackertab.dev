import { BiCommentDetail } from 'react-icons/bi'
import { VscTriangleUp } from 'react-icons/vsc'
import { CardItemWithActions, CardLink, CardMetaContainer, CardMetaItem, PostMetadata } from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { BaseItemPropsType, Product } from 'src/types'

const ArticleItem = ({ item, analyticsTag }: BaseItemPropsType<Product>) => {
  const { listingMode } = useUserPreferences()

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={{ ...item, title: item.title }}
      hasMetadata={listingMode === 'normal'}
      cardItem={
        <div className="flex flex-row">
          <img className="mr-3 size-[52px]" loading="lazy" src={item.image_url} alt={item.title} />
          <div className="flex basis-full flex-col">
            <CardLink
              link={item.url}
              analyticsAttributes={{
                [Attributes.POINTS]: item.votes_count,
                [Attributes.TRIGERED_FROM]: 'card',
                [Attributes.TITLE]: item.title,
                [Attributes.LINK]: item.url,
                [Attributes.SOURCE]: analyticsTag,
              }}>
              {item.title}
            </CardLink>
            <CardMetaContainer as="p" layout="block">
              {item.tagline}
            </CardMetaContainer>

            {listingMode === 'normal' && (
              <PostMetadata as="p">
                <CardMetaItem noWrap icon={<BiCommentDetail />}>
                  {item.comments_count || 0} comments
                </CardMetaItem>
                {item.tags && item.tags.length > 0 ? (
                  <CardMetaItem noWrap>
                    {item.tags[0]}
                  </CardMetaItem>
                ) : null}
              </PostMetadata>
            )}
          </div>
          <div className="ml-1 flex h-[52px] w-[45px] shrink-0 flex-col items-center justify-center rounded-[2px] border border-card-border px-2 text-center">
            <VscTriangleUp />
            <span className="mt-1 block text-sm font-bold leading-none">{item.votes_count}</span>
          </div>
        </div>
      }
    />
  )
}

export default ArticleItem
