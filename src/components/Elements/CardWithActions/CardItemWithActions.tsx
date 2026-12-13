import clsx from 'clsx'
import React, { useCallback, useEffect, useState } from 'react'
import { BiBookmarkMinus, BiBookmarkPlus, BiCheckDouble, BiShareAlt, BiX } from 'react-icons/bi'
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
import { twMerge } from 'tailwind-merge'
import { useShallow } from 'zustand/shallow'
import { PostMetadata } from '../CardMeta'
import { PostActionsContext } from './PostActionsContext'

export const POST_ACTION_BUTTON_CLASS =
  'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-lg text-card-action-fg transition-colors duration-150 hover:bg-card-focus hover:text-text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:size-9'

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
    /** A render callback can keep the toolbar visible while a portaled overlay is open. */
    Component:
      | React.ReactNode
      | ((props: { onOpenChange: (open: boolean) => void }) => React.ReactNode)
  }>
  sourceType?: 'rss' | 'supported'
  containerClassName?: string
  /** Set false when cardItem has no PostMetadata row (e.g. compact mode). */
  hasMetadata?: boolean
}

export const CardItemWithActions = ({
  cardItem,
  item,
  source,
  showBookmarkAction = true,
  customActions,
  sourceType = 'supported',
  containerClassName,
  hasMetadata = true,
}: CardItemWithActionsProps) => {
  const [shareModalData, setShareModalData] = useState<ShareModalData>()
  const [touchOpen, setTouchOpen] = useState(false)
  // Portaled menus are not descendants for CSS hover/focus selectors.
  const [actionMenuOpen, setActionMenuOpen] = useState(false)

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
  const toolbar = (
    <div
      role="group"
      aria-label="Post actions"
      className="relative z-10 inline-flex w-max max-w-full min-w-0 items-center overflow-hidden rounded-full border border-card-action-fg/20 bg-card-action-bg/40 shadow-md">
      <div className="app-scrollbar flex min-w-0 flex-1 items-center overflow-x-auto">
        {customActions?.map((action) => (
          <div key={action.label} className="shrink-0" title={action.label}>
            {typeof action.Component === 'function'
              ? action.Component({ onOpenChange: setActionMenuOpen })
              : action.Component}
          </div>
        ))}
        {showBookmarkAction && (
          <button
            type="button"
            className={twMerge(
              POST_ACTION_BUTTON_CLASS,
              isBookmarked && 'bg-card-action-active-bg text-card-action-active-fg'
            )}
            onClick={onBookmarkClicked}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark post'}
            aria-pressed={isBookmarked}>
            {isBookmarked ? <BiBookmarkMinus /> : <BiBookmarkPlus />}
          </button>
        )}
        <button
          type="button"
          className={twMerge(
            POST_ACTION_BUTTON_CLASS,
            isRead && 'bg-card-action-active-bg text-card-action-active-fg'
          )}
          onClick={onMarkAsReadClicked}
          title={isRead ? 'Mark as unread' : 'Mark as read'}
          aria-label={isRead ? 'Mark as unread' : 'Mark as read'}
          aria-pressed={isRead}>
          <BiCheckDouble />
        </button>
        <button
          type="button"
          className={POST_ACTION_BUTTON_CLASS}
          onClick={onShareModalClicked}
          title="Share post"
          aria-label="Share post">
          <BiShareAlt />
        </button>
      </div>
      <button
        type="button"
        className={clsx(
          POST_ACTION_BUTTON_CLASS,
          '[@media(hover:hover)_and_(pointer:fine)]:hidden'
        )}
        onClick={() => setTouchOpen(false)}
        title="Show post metadata"
        aria-label="Show post metadata">
        <BiX />
      </button>
    </div>
  )
  return (
    <div
      key={item.id}
      data-actions-open={touchOpen || actionMenuOpen || !!shareModalData || undefined}
      className={twMerge(
        'group/card-row relative cursor-pointer snap-start border-b border-card-divider px-4 py-2 last:border-b-0 hover:bg-card-focus',
        isRead && 'opacity-30',
        containerClassName ? clsx(containerClassName) : ''
      )}>
      {shareModalData && (
        <React.Suspense fallback={null}>
          <ShareModal
            showModal={true}
            closeModal={() => setShareModalData(undefined)}
            shareData={shareModalData}
          />
        </React.Suspense>
      )}
      <PostActionsContext.Provider value={{ toolbar, setTouchOpen }}>
        {cardItem}
        {!hasMetadata && (
          <div className="[@media(hover:hover)_and_(pointer:fine)]:invisible [@media(hover:hover)_and_(pointer:fine)]:absolute [@media(hover:hover)_and_(pointer:fine)]:right-4 [@media(hover:hover)_and_(pointer:fine)]:bottom-2 [@media(hover:hover)_and_(pointer:fine)]:max-w-[calc(100%_-_2rem)] [@media(hover:hover)_and_(pointer:fine)]:rounded [@media(hover:hover)_and_(pointer:fine)]:bg-card-bg [@media(hover:hover)_and_(pointer:fine)]:group-hover/card-row:visible [@media(hover:hover)_and_(pointer:fine)]:group-hover/card-row:bg-card-focus [@media(hover:hover)_and_(pointer:fine)]:group-focus-within/card-row:visible [@media(hover:hover)_and_(pointer:fine)]:group-data-[actions-open=true]/card-row:visible [@media(hover:hover)_and_(pointer:fine)]:[&>.post-metadata]:mt-0">
            <PostMetadata />
          </div>
        )}
      </PostActionsContext.Provider>
    </div>
  )
}
