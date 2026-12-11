import { MdAccessTime } from 'react-icons/md'
import {
  CardItemWithActions,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  ColoredLanguagesBadge,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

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
              [Attributes.TRIGERED_FROM]: 'card',
              [Attributes.TITLE]: item.title,
              [Attributes.LINK]: item.url,
              [Attributes.SOURCE]: analyticsTag,
              [Attributes.LANGUAGE]: selectedTag?.value,
            }}
          >
            <div>{item.title}</div>
          </CardLink>
          {listingMode === 'normal' && (
            <>
              <CardMetaContainer as="p" layout="block">
                <CardMetaItem icon={<MdAccessTime />}>
                  {format(new Date(item.published_at))}
                </CardMetaItem>
              </CardMetaContainer>
              <CardMetaContainer as="p">
                <ColoredLanguagesBadge languages={item.tags.slice(0, 4)} />
              </CardMetaContainer>
            </>
          )}
        </>
      }
    />
  )
}

export default ArticleItem
