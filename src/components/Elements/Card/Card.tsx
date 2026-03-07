import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import { AdvBanner } from 'src/features/adv'
import { useAuth } from 'src/features/auth'
import { DesktopBreakpoint } from 'src/providers/DesktopBreakpoint'
import { MobileBreakpoint } from 'src/providers/MobileBreakpoint'
import { CardPropsType } from 'src/types'

type RootCardProps = CardPropsType & {
  children: React.ReactNode
  titleComponent?: React.ReactNode
  settingsComponent?: React.ReactNode
  fullBlock?: boolean
}
export const Card = React.forwardRef<HTMLDivElement, RootCardProps>(
  (
    {
      meta,
      titleComponent,
      settingsComponent,
      className,
      withAds = false,
      children,
      fullBlock = false,
      knob,
    },
    ref
  ) => {
    const { icon, label, badge } = meta
    const [canAdsLoad, setCanAdsLoad] = useState(true)
    const { user } = useAuth()

    useEffect(() => {
      if (!withAds) {
        return
      }

      const handleClassChange = () => {
        if (document.documentElement.classList.contains('dndState')) {
          setCanAdsLoad(false)
        } else {
          setCanAdsLoad(true)
        }
      }

      const observer = new MutationObserver(handleClassChange)
      observer.observe(document.documentElement, { attributes: true })

      return () => {
        observer.disconnect()
      }
    }, [withAds])

    return (
      <div
        ref={ref}
        className={clsx(
          'card-shell flex grow-0 shrink-0 basis-auto snap-start flex-col overflow-hidden border rounded-lg border-card-border bg-card-bg ',
          fullBlock && 'fullBlock',
          className
        )}>
        <MobileBreakpoint>
          {settingsComponent && <button className="floatingFilter">{settingsComponent}</button>}
        </MobileBreakpoint>
        <div className="card-header relative flex items-center justify-center gap-1.5 text-base font-normal text-card-header-fg">
          {knob}
          <span className="card-header-icon">{icon}</span> {titleComponent || label}{' '}
          <DesktopBreakpoint>
            {settingsComponent && (
              <span className="card-header-settings">{settingsComponent}</span>
            )}
          </DesktopBreakpoint>
          {badge && <span className="card-header-badge">{badge}</span>}
        </div>

        {canAdsLoad && withAds && !user?.isSupporter && (
          <div className="ad-wrapper blockRow">
            <AdvBanner />
          </div>
        )}

        <div className="flex grow flex-col overflow-x-hidden overflow-y-auto">{children}</div>
      </div>
    )
  }
)
