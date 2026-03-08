import { useEffect, useMemo, useState } from 'react'
import { clsx } from 'clsx'
import { createPortal } from 'react-dom'
import { HiSparkles } from 'react-icons/hi'
import ReactMarkdown from 'react-markdown'
import BeatLoader from 'react-spinners/BeatLoader'
import ReactTooltip from 'react-tooltip'
import { trackChangeLogOpen } from 'src/lib/analytics'
import { getAppVersion } from 'src/utils/Os'
import { format } from 'timeago.js'
import { useGetVersions } from '../api/getVersions'
import { useChangelogStore } from '../stores/changelog'
import { isVersionLowerOrEqual } from '../utils/semver'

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
              href="/#"
              className="cursor-pointer rounded-full bg-tooltip-accent px-2 py-0.5 text-sm font-bold text-white no-underline"
              onClick={() => window.open(item.html_url, '_blank')}>
              {item.name}
            </a>
            <span className="text-xs">{format(new Date(item.published_at))}</span>
          </div>
          <div className="!px-4 text-[110%] leading-[26px] border-b border-[var(--tooltip-divider-color)]">
            <ReactMarkdown children={item.body} />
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
          className="pointer-events-auto !w-[360px] !min-h-60 !max-h-[400px] !overflow-x-hidden !overflow-y-scroll !bg-[var(--tooltip-background-color)] !p-0 !text-[var(--tooltip-text-color)] shadow-[0_4px_10px_var(--tooltip-shadow-color)] [scrollbar-color:var(--scrollbar-accent-color)_var(--scrollbar-background-color)] [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-accent-color)] [&::-webkit-scrollbar-thumb:hover]:bg-card-header-fg"
          globalEventOff="click">
          {isLoading ? (
            <div className="flex min-h-60 items-center justify-center">
              <BeatLoader color={'#A9B2BD'} loading={isLoading} size={15} />
            </div>
          ) : isError || !versions.length ? (
            <p className="text-center text-sm text-red-500">Failed to load the changelog</p>
          ) : (
            versionsMemo
          )}
        </ReactTooltip>,
        document.body
      )}

      <button
        aria-label="Open changelog"
        className={clsx(
          'relative -left-1.5 -top-2.5 hidden h-5 w-auto cursor-pointer items-center justify-center rounded-full border-2 border-bg bg-gray-500 px-1 text-center text-xs lowercase text-white md:inline-flex',
          !isChangelogRead() && 'bg-tooltip-accent'
        )}
        data-for={tooltipId}
        data-tip>
        <div className="flex flex-row items-center">
          <HiSparkles style={{ width: 14 }} /> {!isChangelogRead() && 'New'}
        </div>
      </button>
    </>
  )
}
