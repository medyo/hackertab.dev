import React from 'react'
import 'react-contexify/dist/ReactContexify.css'
import { NavLink, Outlet } from 'react-router-dom'

export const SettingsLayout = () => {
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
    <div className="flex h-screen flex-col">
      <div className="box-border flex min-h-full flex-col p-0 md:flex-row md:p-5">
        <nav className="flex h-12 w-auto flex-row gap-2 overflow-x-auto p-0 pt-0 md:h-auto md:w-52 md:flex-col md:gap-2.5 md:pb-10 md:pl-6 md:pr-0 md:pt-6">
          {navigation.map((item) => {
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  [
                    'min-h-6 whitespace-nowrap px-2.5 py-2 text-lg no-underline text-tabs-text',
                    isActive
                      ? 'border-b-4 border-tabs-active font-bold text-tabs-active md:border-b-0 md:border-r-4'
                      : '',
                  ].join(' ')
                }>
                {item.name}
              </NavLink>
            )
          })}
        </nav>

        <div className="settings-panel h-auto w-full rounded-xl bg-card-bg">
          <React.Suspense fallback={<></>}>
            <Outlet />
          </React.Suspense>
        </div>
      </div>
    </div>
  )
}
