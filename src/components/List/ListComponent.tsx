import React, { memo, ReactNode, useMemo } from 'react'
import { Placeholder } from 'src/components/placeholders'
import { MAX_ITEMS_PER_CARD } from 'src/config'
import { useUserPreferences } from 'src/stores/preferences'
import { useReadPosts } from 'src/stores/readPosts'
import { ListEmptyState, ListEmptyStateProps } from './ListEmptyState'

type PlaceholdersProps = {
  placeholder: ReactNode
}

const Placeholders = memo<PlaceholdersProps>(({ placeholder }) => {
  return (
    <>
      {[...Array(7)].map((_, i) => (
        <span key={i}>{placeholder}</span>
      ))}
    </>
  )
})

export type ListComponentPropsType<T extends unknown> = ListEmptyStateProps & {
  items?: T[]
  sortBy?: keyof T
  sortFn?: (a: T, b: T) => number
  isLoading: boolean
  renderItem: (item: T, index: number) => React.ReactNode
  placeholder?: React.ReactNode
  header?: React.ReactNode
  refresh?: boolean
  error?: any
  limit?: number
}

export function ListComponent<T extends any>(props: ListComponentPropsType<T>) {
  const {
    items,
    sortBy,
    isLoading,
    error,
    sortFn,
    renderItem,
    header,
    placeholder = <Placeholder />,
    limit = MAX_ITEMS_PER_CARD,
    emptyStateFilters,
    onClearFilters,
  } = props

  const { showReadPosts } = useUserPreferences()
  const readPostIdSet = useReadPosts((state) => state.readPostIdSet)

  const filteredItems = useMemo(() => {
    if (!items || items.length === 0) {
      return []
    }

    if (showReadPosts) {
      return items
    }

    return items.filter((item: any) => !readPostIdSet.has(item.id))
  }, [items, readPostIdSet, showReadPosts])

  const sortedData = useMemo(() => {
    if (!filteredItems || filteredItems.length == 0) return []
    if (!sortBy) return filteredItems

    const result = sortFn
      ? [...filteredItems].sort(sortFn)
      : [...filteredItems].sort((a, b) => {
          const aVal = a[sortBy]
          const bVal = b[sortBy]
          if (typeof aVal === 'number' && typeof bVal === 'number') return bVal - aVal
          if (typeof aVal === 'string' && typeof bVal === 'string') return bVal.localeCompare(aVal)
          return 0
        })

    return result
  }, [sortBy, sortFn, filteredItems])

  const enrichedItems = useMemo(() => {
    if (!sortedData || sortedData.length === 0) {
      return []
    }

    try {
      return sortedData.slice(0, limit).map((item, index) => {
        let content: ReactNode[] = [renderItem(item, index)]
        if (header && index === 0) {
          content.unshift(header)
        }

        return content
      })
    } catch (e) {
      return []
    }
  }, [sortedData, header, renderItem, limit])

  if (isLoading) {
    return <Placeholders placeholder={placeholder} />
  }
  if (error) {
    return <p className="m-auto p-4 text-center text-base leading-6">{error?.message || error}</p>
  }

  if (items && items.length === 0 && emptyStateFilters?.length) {
    return <ListEmptyState emptyStateFilters={emptyStateFilters} onClearFilters={onClearFilters} />
  }

  if (items && filteredItems.length === 0) {
    return (
      <div className="m-auto flex w-full flex-col items-center gap-2 p-4 text-center text-base leading-6">
        <b>✨ You're all caught up!</b>
        <p>Check back later for fresh content.</p>
      </div>
    )
  }

  return <>{enrichedItems}</>
}
