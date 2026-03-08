import { MdAccessTime } from 'react-icons/md'
import { CardItemWithActions, CardLink, CardMetaContainer, CardMetaItem } from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

const ArticleItem = (props: BaseItemPropsType<Article>) => {
  const { item, selectedTag, analyticsTag } = props
  if (!item) {
    return null
  }
  return (
    <CardItemWithActions
      source={analyticsTag}
      sourceType="rss"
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
            }}>
            <div>{item.title}</div>
          </CardLink>
          <>
            <CardMetaContainer as="p" layout="block">
              <CardMetaItem icon={<MdAccessTime />}>{format(new Date(item.published_at))}</CardMetaItem>
            </CardMetaContainer>
            {/* <p className="mt-2 m-0 flex flex-row flex-wrap items-center">
              <ColoredLanguagesBadge languages={item.tags.slice(0, 4)} />
            </p> */}
          </>
        </>
      }
    />
  )
}

export default ArticleItem
