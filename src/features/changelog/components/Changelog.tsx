import { clsx } from 'clsx'
import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { HiSparkles } from 'react-icons/hi'
import BeatLoader from 'react-spinners/BeatLoader'
import ReactTooltip from 'react-tooltip'
import { trackChangeLogOpen } from 'src/lib/analytics'
import { getAppVersion } from 'src/utils/Os'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'
import { format } from 'timeago.js'
import { useGetVersions } from '../api/getVersions'
import { useChangelogStore } from '../stores/changelog'
import { isVersionLowerOrEqual } from '../utils/semver'

const ChangelogMarkdown = lazy(() => import('./ChangelogMarkdown'))

export const Changelog = () => {
  const tooltipId = 'tl-1'
  const [tooltipShown, setTooltipShown] = useState(false)
  const {
    isLoading,
    isError,
    data: versions,
  } = useGetVersions({
    config: {
      enabled: tooltipShown,
      select: (data) => {
        const currentVersion = getAppVersion()
        if (!currentVersion) return data
        return data.filter((item) => isVersionLowerOrEqual(item.name, currentVersion))
      },
    },
  })

  const { lastReadVersion, markVersionAsRead } = useChangelogStore()

  const isChangelogRead = (): boolean => {
    return lastReadVersion === getAppVersion()
  }

  useEffect(() => {
    const currentVersion = getAppVersion()
    if (tooltipShown) {
      trackChangeLogOpen()

      if (currentVersion) {
        markVersionAsRead(currentVersion)
      }
    }
  }, [tooltipShown, markVersionAsRead])

  const versionsMemo = useMemo(() => {
    return (versions || []).map((item) => {
      return (
        <div key={item.name}>
          <div className="flex items-center justify-between !px-4 !pb-1 !pt-4">
            <a
              href={getSafeHttpUrl(item.html_url) || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-full bg-[var(--tooltip-accent-color)] px-2 py-0.5 text-sm font-bold text-white no-underline"
            >
              {item.name}
            </a>
            <span className="text-xs">{format(new Date(item.published_at))}</span>
          </div>
          <div className="!px-4 text-[110%] leading-[26px] border-b border-[var(--tooltip-divider-color)]">
            <Suspense fallback={null}>
              <ChangelogMarkdown>{item.body}</ChangelogMarkdown>
            </Suspense>
          </div>
        </div>
      )
    })
  }, [versions])
  return (
    <>
      {createPortal(
        <ReactTooltip
          id={tooltipId}
          event="click"
          scrollHide={false}
          textColor="var(--tooltip-text-color)"
          backgroundColor="var(--tooltip-background-color)"
          arrowColor="var(--tooltip-background-color)"
          afterShow={() => {
            setTooltipShown(true)
          }}
          place="bottom"
          className="!pointer-events-auto !w-[360px] !bg-[var(--tooltip-background-color)] !p-0 !text-[var(--tooltip-text-color)] !opacity-100 shadow-[0_4px_10px_var(--tooltip-shadow-color)]"
          globalEventOff="click"
        >
          <div
            className="app-scrollbar max-h-[400px] min-h-60 overflow-x-hidden overflow-y-auto overscroll-contain bg-[var(--tooltip-background-color)]"
            onClick={(event) => event.stopPropagation()}
          >
            {isLoading ? (
              <div className="flex min-h-60 items-center justify-center">
                <BeatLoader color={'#A9B2BD'} loading={isLoading} size={15} />
              </div>
            ) : isError || !versions.length ? (
              <p className="text-center text-sm text-red-500">Failed to load the changelog</p>
            ) : (
              versionsMemo
            )}
          </div>
        </ReactTooltip>,
        document.body
      )}

      <button
        aria-label="Open changelog"
        className={clsx(
          'relative -left-1.5 -top-2.5 hidden h-5 w-auto cursor-pointer items-center justify-center rounded-full bg-gray-500 px-1 text-center text-xs lowercase text-white md:inline-flex',
          !isChangelogRead() && 'bg-[var(--tooltip-accent-color)]'
        )}
        data-for={tooltipId}
        data-tip
      >
        <div className="flex flex-row items-center">
          <HiSparkles className="w-4" /> {!isChangelogRead() && 'New'}
        </div>
      </button>
    </>
  )
}
