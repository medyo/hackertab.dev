import React from 'react'
import { Footer } from 'src/components/Layout'
import { SettingsContentLayout } from 'src/components/Layout/SettingsContentLayout'
import {
  identifyUserLinksInNewTab,
  identifyUserListingMode,
  identifyUserTheme,
  trackListingModeSelect,
  trackTabTarget,
  trackThemeSelect,
} from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { SettingsField, SettingsToggle } from '../ui'
import { DeleteAccount } from '../UserSettings/DeleteAccount'
import { UserInfo } from '../UserSettings/UserInfo'
import { CardsNumberSettings } from './CardsNumberSettings'
import { DNDSettings } from './DNDSettings'
import { LayoutSettings } from './LayoutSettings'

export const GeneralSettings = () => {
  const {
    openLinksNewTab,
    listingMode,
    theme,
    setTheme,
    setListingMode,
    setOpenLinksNewTab,
  } = useUserPreferences()

  const onOpenLinksNewTabChange = (checked: boolean) => {
    trackTabTarget(checked)
    identifyUserLinksInNewTab(checked)
    setOpenLinksNewTab(checked)
  }

  const onlistingModeChange = (checked: boolean) => {
    const value = checked ? 'compact' : 'normal'
    trackListingModeSelect(value)
    identifyUserListingMode(value)
    setListingMode(value)
  }

  const onDarkModeChange = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    trackThemeSelect(newTheme)
    identifyUserTheme(newTheme)
  }

  return (
    <SettingsContentLayout
      title="General Settings"
      description={
        'Customize your experience by selecting the number of cards you want to see, the search engine you want to use and more.'
      }>
      <div>
        <UserInfo />
        <LayoutSettings />
        <CardsNumberSettings />

        <SettingsField title="Dark Mode">
          <SettingsToggle
            checked={theme === 'dark'}
            onChange={onDarkModeChange}
            ariaLabel="Toggle dark mode"
          />
        </SettingsField>

        <SettingsField title="Open links in a new tab">
          <SettingsToggle
            checked={openLinksNewTab}
            onChange={onOpenLinksNewTabChange}
            ariaLabel="Toggle open links in new tab"
          />
        </SettingsField>

        <SettingsField title="Compact mode">
          <SettingsToggle
            checked={listingMode === 'compact'}
            onChange={onlistingModeChange}
            ariaLabel="Toggle compact mode"
          />
        </SettingsField>

        <DNDSettings />

        <DeleteAccount />

        <Footer />
      </div>
    </SettingsContentLayout>
  )
}
