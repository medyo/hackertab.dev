import clsx from 'clsx'
import React from 'react'
import { IoClose } from 'react-icons/io5'
import { NavLink, Outlet } from 'react-router-dom'
import { useUiStore } from 'src/stores/ui'

export const SettingsLayout = () => {
  const drawerOpen = useUiStore((state) => state.settingsDrawerOpen)
  const setDrawerOpen = useUiStore((state) => state.setSettingsDrawerOpen)
  const navigation = [
    {
      name: 'Topics',
      path: '/settings/topics',
    },
    {
      name: 'Sources',
      path: '/settings/sources',
    },
    {
      name: 'Bookmarks',
      path: '/settings/bookmarks',
    },
    {
      name: 'AI Prompt Engines',
      path: '/settings/ai-engine',
    },
    {
      name: 'Settings',
      path: '/settings/general',
    },
  ]
  return (
    <div className="flex h-full min-h-0 flex-col">
      <button
        type="button"
        aria-label="Close settings menu"
        className={clsx(
          'fixed inset-0 z-[4] cursor-default border-0 bg-overlay p-0 transition-opacity md:hidden',
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={() => setDrawerOpen(false)}
      />

      <div className="box-border flex min-h-0 flex-1 flex-col md:flex-row md:p-5">
        <nav
          className={clsx(
            'app-scrollbar fixed inset-y-0 left-0 z-[5] flex w-72 flex-col gap-2 overflow-y-auto bg-card-bg p-4 shadow-2xl transition-transform duration-200 md:static md:z-auto md:h-auto md:w-64 md:shrink-0 md:translate-x-0 md:gap-2.5 md:overflow-visible md:bg-transparent md:pb-10 md:pl-6 md:pr-4 md:pt-6 md:shadow-none',
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          )}>
          <div className="mb-2 flex items-center justify-between md:hidden">
            <span className="text-xl font-bold text-text-primary">Settings</span>
            <button
              type="button"
              aria-label="Close settings menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-0 bg-button-bg text-xl text-button-fg"
              onClick={() => setDrawerOpen(false)}>
              <IoClose />
            </button>
          </div>
          {navigation.map((item) => {
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) =>
                  [
                    'box-border min-h-6 whitespace-nowrap px-2.5 py-2 text-lg no-underline md:px-4',
                    isActive
                      ? 'border-r-4 border-tabs-active font-bold text-tabs-active'
                      : 'text-tabs-text',
                  ].join(' ')
                }>
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="h-full min-h-0 w-full min-w-0 rounded-xl bg-card-bg shadow-[0_0_12px_var(--card-border-color)] md:flex-1">
          <React.Suspense fallback={<></>}>
            <Outlet />
          </React.Suspense>
        </div>
      </div>
    </div>
  )
}
