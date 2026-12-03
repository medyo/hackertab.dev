import { useRef } from 'react'
import { BiBookmarkMinus } from 'react-icons/bi'
import { RiFileDownloadFill, RiFileUploadFill } from 'react-icons/ri'
import toast from 'react-simple-toasts'
import { Button, CardLink, CircleButton } from 'src/components/Elements'
import { SettingsContentLayout } from 'src/components/Layout/SettingsContentLayout'
import { SUPPORTED_CARDS } from 'src/config/supportedCards'
import { BookmarkedPost } from 'src/features/bookmarks'
import { Attributes, trackLinkUnBookmark } from 'src/lib/analytics'
import { useBookmarks } from 'src/stores/bookmarks'
import { useUserPreferences } from 'src/stores/preferences'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'

type BookmarkItemProps = {
  item: BookmarkedPost
  appendRef?: boolean
}

export const BookmarkItem = ({ item, appendRef = false }: BookmarkItemProps) => {
  const { unbookmarkPost } = useBookmarks()
  const { userCustomCards } = useUserPreferences()

  const AVAILABLE_CARDS = [...SUPPORTED_CARDS, ...userCustomCards]
  const source = AVAILABLE_CARDS.find((card) => card.value === item.source)

  const analyticsAttrs = {
    [Attributes.TRIGERED_FROM]: 'bookmarks',
    [Attributes.TITLE]: item.title,
    [Attributes.LINK]: item.url,
    [Attributes.SOURCE]: item.source,
  }
  const unBookmark = () => {
    unbookmarkPost(item)
    trackLinkUnBookmark(analyticsAttrs)
    toast('Link removed from the bookmarks', {
      className: 'rounded-[10px] bg-card-bg px-5 py-2.5 text-text-primary',
    })
  }
  return (
    <div className="flex flex-row border-b border-card-divider pb-3 pr-3">
      <CardLink
        className="flex flex-col gap-2"
        link={item.url}
        appendRef={appendRef}
        analyticsAttributes={analyticsAttrs}
      >
        <div className="text-base font-bold text-text-primary">{item.title}</div>
        {source && (
          <div className="flex flex-row items-center gap-1 text-sm text-text-secondary">
            {source.type === 'supported' ? (
              <span className="inline-flex size-4 shrink-0 items-center justify-center [&_img]:size-4 [&_img]:object-contain [&_svg]:size-4">
                {source.icon}
              </span>
            ) : (
              <img className="size-4 shrink-0 object-contain" src={source.icon as string} alt="" />
            )}
            <span>{source.label}</span>
          </div>
        )}
      </CardLink>
      <div className="ml-auto">
        <button
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-button-bg text-xl text-button-fg"
          aria-label="Remove from bookmarks"
          onClick={unBookmark}
        >
          <BiBookmarkMinus />
        </button>
      </div>
    </div>
  )
}

export const BookmarkSettings = () => {
  const inputFile = useRef<HTMLInputElement | null>(null)
  const { initState, userBookmarks } = useBookmarks()

  const importBookmarks = () => {
    inputFile.current?.click()
  }

  const exportBookmarks = () => {
    const blob = new Blob([JSON.stringify(userBookmarks, null, 2)], {
      type: 'application/json',
    })
    const downloadURL = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = downloadURL
    link.download = 'hackertabBookmarks'
    link.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        try {
          const importData: unknown = JSON.parse(String(reader.result))
          if (!Array.isArray(importData)) {
            throw new Error('Bookmarks file must contain an array')
          }

          const knownUrls = new Set(userBookmarks.map((bookmark) => bookmark.url))
          const validatedData: BookmarkedPost[] = []
          for (const item of importData) {
            if (!item || typeof item !== 'object') continue
            const data = item as Record<string, unknown>
            const url = getSafeHttpUrl(data.url)
            if (typeof data.title !== 'string' || !url || knownUrls.has(url)) continue

            knownUrls.add(url)
            validatedData.push({
              title: data.title,
              url,
              source: typeof data.source === 'string' ? data.source : '',
              sourceType: data.sourceType === 'rss' ? 'rss' : 'supported',
            })
          }

          initState({ userBookmarks: [...userBookmarks, ...validatedData] })
          toast('Your bookmarks have been successfully imported', {
            className: 'rounded-[10px] bg-card-bg px-5 py-2.5 text-text-primary',
          })
        } catch {
          toast('Could not import this bookmarks file', {
            className: 'rounded-[10px] bg-card-bg px-5 py-2.5 text-text-primary',
          })
        } finally {
          event.target.value = ''
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <>
      <SettingsContentLayout
        title="Bookmarks"
        description="Find all your bookmarks here. You can remove a bookmark by clicking on the remove icon."
        actions={
          <div className="flex items-center gap-2">
            <input
              type="file"
              id="file"
              ref={inputFile}
              accept="application/json"
              className="hidden"
              onChange={handleFileChange}
            />
            <Button onClick={importBookmarks}>
              <RiFileUploadFill />
              Import
            </Button>
            <CircleButton onClick={() => exportBookmarks()}>
              <RiFileDownloadFill />
            </CircleButton>
          </div>
        }
      >
        <div className="flex flex-col gap-3">
          {userBookmarks.map((bm) => (
            <BookmarkItem item={bm} key={bm.url} />
          ))}
        </div>
      </SettingsContentLayout>
    </>
  )
}
