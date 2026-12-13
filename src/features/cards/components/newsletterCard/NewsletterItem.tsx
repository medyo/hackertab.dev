import { HiCode, HiDocumentText, HiMail, HiPlay } from 'react-icons/hi'
import { MdAccessTime } from 'react-icons/md'
import {
  CardItemWithActions,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  PostMetadata,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'
import {
  getNewsletterContentType,
  getNewsletterDigest,
  NewsletterContentType,
} from './newsletterMetadata'

const CONTENT_TYPES: Record<NewsletterContentType, { label: string; icon: React.ReactNode }> = {
  article: { label: 'Article', icon: <HiDocumentText /> },
  tool: { label: 'Tool', icon: <HiCode /> },
  video: { label: 'Video', icon: <HiPlay /> },
}

export const NewsletterItem = ({ item, analyticsTag }: BaseItemPropsType<Article>) => {
  const { listingMode } = useUserPreferences()
  const digest = getNewsletterDigest(item.canonical_url)
  const contentType = CONTENT_TYPES[getNewsletterContentType(item.url)]
  const analyticsAttributes = {
    [Attributes.TRIGERED_FROM]: 'card',
    [Attributes.TITLE]: item.title,
    [Attributes.LINK]: item.url,
    [Attributes.SOURCE]: analyticsTag,
  }

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={item}
      cardItem={
        <>
          <CardLink link={item.url} analyticsAttributes={analyticsAttributes}>
            <div>{item.title}</div>
          </CardLink>
          {item.description?.trim() && (
            <CardMetaContainer as="p" layout="block">
              {item.description}
            </CardMetaContainer>
          )}
          <PostMetadata>
            <CardMetaItem noWrap icon={contentType.icon}>
              {contentType.label}
            </CardMetaItem>
            {digest?.number && (
              <CardMetaItem noWrap icon={<HiMail />}>
                {`Digest #${digest.number}`}
              </CardMetaItem>
            )}
            {listingMode === 'normal' && (
              <CardMetaItem
                noWrap
                title={new Date(item.published_at).toUTCString()}
                icon={<MdAccessTime />}
              >
                {format(new Date(item.published_at))}
              </CardMetaItem>
            )}
          </PostMetadata>
        </>
      }
    />
  )
}
