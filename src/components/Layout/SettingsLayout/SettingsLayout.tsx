import React from 'react'
import { Outlet } from 'react-router-dom'
import { SettingsNavigation } from './SettingsNavigation'

export const SettingsLayout = () => {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="box-border flex min-h-0 flex-1 flex-col md:flex-row md:p-5">
        <SettingsNavigation />
        <div className="h-full min-h-0 w-full min-w-0 rounded-xl bg-card-bg shadow-[0_0_12px_var(--card-border-color)] md:flex-1">
          <React.Suspense fallback={<></>}>
            <Outlet />
          </React.Suspense>
        </div>
      </div>
    </div>
  )
}
