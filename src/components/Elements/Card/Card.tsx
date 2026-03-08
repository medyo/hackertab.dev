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
          {settingsComponent && (
            <button
              className="fixed right-4 bottom-16 z-[2] flex size-12 items-center justify-center rounded-full border border-transparent bg-primary text-white shadow-[0_2px_8px_var(--card-actions-shadow)] md:hidden [&_svg]:text-2xl">
              {settingsComponent}
            </button>
          )}
        </MobileBreakpoint>
        <div className="group/card-header relative flex h-14 items-center justify-center gap-1.5 py-3 text-base font-normal text-card-header-fg hover:bg-[linear-gradient(90deg,var(--card-actions-shadow)_0%,transparent_34%)]">
          {knob}
          <span className="flex size-4">{icon}</span> {titleComponent || label}{' '}
          <DesktopBreakpoint>
            {settingsComponent && (
              <span className="flex cursor-pointer justify-center text-[1.2em] text-[#96a2ae] opacity-0 transition-opacity duration-200 group-hover/card-header:opacity-100 focus-within:opacity-100">
                {settingsComponent}
              </span>
            )}
          </DesktopBreakpoint>
          {badge && (
            <span className="inline-flex h-5 w-auto items-center justify-center rounded-full bg-[var(--tooltip-accent-color)] px-1.5 text-center text-xs lowercase text-white">
              {badge}
            </span>
          )}
        </div>

        {canAdsLoad && withAds && !user?.isSupporter && (
          <div className="relative snap-start border-b border-card-divider px-4 py-2 hover:bg-card-focus">
            <AdvBanner />
          </div>
        )}

        <div className="flex grow flex-col overflow-x-hidden overflow-y-auto [scrollbar-color:var(--scrollbar-accent-color)_var(--scrollbar-background-color)] [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-accent-color)] [&::-webkit-scrollbar-thumb:hover]:bg-card-header-fg">
          {children}
        </div>
      </div>
    )
  }
)
