import { BiCommentDetail } from 'react-icons/bi'
import { VscTriangleUp } from 'react-icons/vsc'
import { CardItemWithActions, CardLink, CardMetaContainer, CardMetaItem } from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { BaseItemPropsType, Product } from 'src/types'

const ArticleItem = ({ item, analyticsTag }: BaseItemPropsType<Product>) => {
  const { listingMode } = useUserPreferences()

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={{ ...item, title: item.title }}
      cardItem={
        <div className="flex flex-row">
          <img className="mr-3 size-[52px]" loading="lazy" src={item.image_url} alt={item.title} />
          <div className="flex basis-full flex-col">
            <CardLink
              link={item.url}
              appendRef={false}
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
              <CardMetaContainer as="p">
                <CardMetaItem noWrap icon={<BiCommentDetail />}>
                  {item.comments_count || 0} comments
                </CardMetaItem>
                {item.tags && item.tags.length > 0 ? (
                  <CardMetaItem noWrap>
                    {item.tags[0]}
                  </CardMetaItem>
                ) : null}
              </CardMetaContainer>
            )}
          </div>
          <div className="ml-1 block h-0 w-[45px] rounded-[2px] border border-card-border px-2 py-3 text-center">
            <VscTriangleUp className="inline-block align-[-0.125em]" />
            <span className="mt-1 block text-sm font-bold">{item.votes_count}</span>
          </div>
        </div>
      }
    />
  )
}

export default ArticleItem
