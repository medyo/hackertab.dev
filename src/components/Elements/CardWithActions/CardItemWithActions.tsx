import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'
import React, { useCallback, useEffect, useState } from 'react'
import { BiBookmarkMinus, BiBookmarkPlus, BiCheckDouble, BiShareAlt } from 'react-icons/bi'
import { ShareModalData } from 'src/features/shareModal/types'
import {
  Attributes,
  trackLinkBookmark,
  trackLinkUnBookmark,
  trackMarkAsRead,
} from 'src/lib/analytics'
import { useBookmarks } from 'src/stores/bookmarks'
import { useReadPosts } from 'src/stores/readPosts'
import { lazyImport } from 'src/utils/lazyImport'
import { useShallow } from 'zustand/shallow'

const { ShareModal } = lazyImport(() => import('src/features/shareModal'), 'ShareModal')

type CardItemWithActionsProps = {
  item: {
    title: string
    url: string
    id: string
  }
  showBookmarkAction?: boolean
  source: string
  cardItem: React.ReactNode
  customActions?: Array<{
    label: string
    Component: React.ReactNode
  }>
  sourceType?: 'rss' | 'supported'
  containerClassName?: string
}

export const CardItemWithActions = ({
  cardItem,
  item,
  source,
  showBookmarkAction = true,
  customActions,
  sourceType = 'supported',
  containerClassName,
}: CardItemWithActionsProps) => {
  const [shareModalData, setShareModalData] = useState<ShareModalData>()

  const { bookmarkPost, unbookmarkPost, userBookmarks } = useBookmarks()
  const { isRead, markAsRead, markAsUnread } = useReadPosts(
    useShallow((state) => ({
      markAsRead: state.markAsRead,
      markAsUnread: state.markAsUnread,
      isRead: state.readPostIds.includes(item.id),
    }))
  )
  const [isBookmarked, setIsBookmarked] = useState(
    userBookmarks.some((bm) => bm.source === source && bm.url === item.url)
  )

  const onMarkAsReadClicked = useCallback(() => {
    if (isRead) {
      markAsUnread(item.id)
    } else {
      markAsRead(item.id)
    }

    if (!isRead) {
      const analyticsAttrs = {
        [Attributes.TRIGERED_FROM]: 'card',
        [Attributes.TITLE]: item.title,
        [Attributes.LINK]: item.url,
        [Attributes.SOURCE]: source,
      }
      trackMarkAsRead(analyticsAttrs)
    }
  }, [isRead, item, markAsRead, markAsUnread, source])

  const onBookmarkClicked = useCallback(() => {
    const itemToBookmark = {
      title: item.title,
      url: item.url,
      source,
      sourceType: sourceType ?? 'rss',
    }
    if (isBookmarked) {
      unbookmarkPost(itemToBookmark)
    } else {
      bookmarkPost(itemToBookmark)
    }
    setIsBookmarked(!isBookmarked)
    const analyticsAttrs = {
      [Attributes.TRIGERED_FROM]: 'card',
      [Attributes.TITLE]: item.title,
      [Attributes.LINK]: item.url,
      [Attributes.SOURCE]: source,
    }
    if (isBookmarked) {
      trackLinkUnBookmark(analyticsAttrs)
    } else {
      trackLinkBookmark(analyticsAttrs)
    }
  }, [isBookmarked, item, source, sourceType, bookmarkPost, unbookmarkPost])

  useEffect(() => {
    setIsBookmarked(userBookmarks.some((bm) => bm.source === source && bm.url === item.url))
  }, [userBookmarks, source, item])

  const onShareModalClicked = useCallback(() => {
    setShareModalData({ title: item.title, link: item.url, source: source })
  }, [item.title, item.url, source])
  return (
    <div
      key={item.id}
      className={twMerge(
        'group/card-row relative snap-start border-b border-card-divider px-4 py-2 last:border-b-0 hover:bg-card-focus',
        isRead && 'opacity-30',
        containerClassName ? clsx(containerClassName) : ''
      )}
    >
      {shareModalData && (
        <React.Suspense fallback={null}>
          <ShareModal
            showModal={true}
            closeModal={() => setShareModalData(undefined)}
            shareData={shareModalData}
          />
        </React.Suspense>
      )}
      {cardItem}
      <div
        className={clsx(
          'pointer-events-none absolute right-0 top-0 flex h-full w-1/3 items-end justify-end',
          isBookmarked && 'bg-gradient-to-l from-card-actions-shadow to-transparent'
        )}
      >
        <button
          className={clsx(
            'pointer-events-auto mb-1.5 mr-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-0 bg-card-action-bg p-0 text-lg leading-3 text-card-action-fg shadow-md transition-opacity duration-300',
            'opacity-100 md:opacity-0 md:group-hover/card-row:opacity-100 focus-visible:opacity-100'
          )}
          onClick={onShareModalClicked}
          aria-label="Open share modal"
        >
          <BiShareAlt />
        </button>

        {customActions &&
          customActions.map((action) => (
            <div key={action.label} aria-label={action.label}>
              {action.Component}
            </div>
          ))}

        {showBookmarkAction && (
          <button
            className={clsx(
              'pointer-events-auto mb-1.5 mr-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-0 p-0 text-lg leading-3 shadow-md transition-[opacity,transform,background-color,color] duration-300 active:scale-95',
              isBookmarked
                ? 'bg-card-action-active-bg text-card-action-active-fg opacity-100'
                : 'bg-card-action-bg text-card-action-fg opacity-100 md:opacity-0 md:group-hover/card-row:opacity-100',
              'focus-visible:opacity-100'
            )}
            onClick={onBookmarkClicked}
            aria-label="Bookmark item"
          >
            {!isBookmarked ? <BiBookmarkPlus /> : <BiBookmarkMinus />}
          </button>
        )}

        <button
          className={clsx(
            'pointer-events-auto mb-1.5 mr-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-0 p-0 text-lg leading-3 shadow-md transition-[opacity,transform,background-color,color] duration-300 active:scale-95',
            isRead
              ? 'bg-card-action-active-bg text-card-action-active-fg opacity-100'
              : 'bg-card-action-bg text-card-action-fg opacity-100 md:opacity-0 md:group-hover/card-row:opacity-100',
            'focus-visible:opacity-100'
          )}
          onClick={onMarkAsReadClicked}
          aria-label={isRead ? 'Mark as unread' : 'Mark as read'}
        >
          <BiCheckDouble />
        </button>
      </div>
    </div>
  )
}
