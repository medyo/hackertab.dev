import { useCallback } from 'react'
import { Card } from 'src/components/Elements'
import { ListPostComponent } from 'src/components/List/ListPostComponent'
import { Article, CardPropsType } from 'src/types'
import { useGetSourceArticles } from '../../api/getSourceArticles'
import { useLazyListLoad } from '../../hooks/useLazyListLoad'
import { MemoizedCardSettings } from '../CardSettings'
import { NewsletterItem } from './NewsletterItem'

export function NewsletterCard(props: CardPropsType) {
  const { meta } = props
  const { ref, isVisible } = useLazyListLoad()
  const { data, error, isLoading } = useGetSourceArticles({
    source: meta.value,
    config: {
      enabled: isVisible,
    },
  })

  const renderItem = useCallback(
    (item: Article) => (
      <NewsletterItem item={item} key={item.id} analyticsTag={meta.analyticsTag} />
    ),
    [meta.analyticsTag]
  )

  return (
    <Card
      ref={ref}
      titleComponent={<>{meta.label}</>}
      settingsComponent={
        <MemoizedCardSettings
          url={meta.link}
          id={meta.value}
          showLanguageFilter={false}
          showDateRangeFilter={false}
        />
      }
      {...props}
    >
      <ListPostComponent
        error={error}
        items={data}
        isLoading={isLoading}
        renderItem={renderItem}
        limit={50}
      />
    </Card>
  )
}
