import { BsMoonFill } from 'react-icons/bs'
import { IoMdSunny } from 'react-icons/io'
import { MdMonitor } from 'react-icons/md'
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
import { Theme } from 'src/types'
import { SettingsField, SettingsToggle } from '../ui'
import { DeleteAccount } from '../UserSettings/DeleteAccount'
import { UserInfo } from '../UserSettings/UserInfo'
import { CardsNumberSettings } from './CardsNumberSettings'
import { DNDSettings } from './DNDSettings'
import { LayoutSettings } from './LayoutSettings'

const themeOptions: Array<{ value: Theme; label: string; icon: React.ReactNode }> = [
  { value: 'light', label: 'Light', icon: <IoMdSunny /> },
  { value: 'dark', label: 'Dark', icon: <BsMoonFill /> },
  { value: 'system', label: 'System', icon: <MdMonitor /> },
]

export const GeneralSettings = () => {
  const {
    openLinksNewTab,
    listingMode,
    theme,
    showReadPosts,
    appendRefToLinks,
    setTheme,
    setListingMode,
    setOpenLinksNewTab,
    setShowReadPosts,
    setAppendRefToLinks,
  } = useUserPreferences()

  const onOpenLinksNewTabChange = (checked: boolean) => {
    trackTabTarget(checked)
    identifyUserLinksInNewTab(checked)
    setOpenLinksNewTab(checked)
  }

  const onListingModeChange = (checked: boolean) => {
    const value = checked ? 'compact' : 'normal'
    trackListingModeSelect(value)
    identifyUserListingMode(value)
    setListingMode(value)
  }

  const onThemeChange = (newTheme: Theme) => {
    setTheme(newTheme)
    trackThemeSelect(newTheme)
    identifyUserTheme(newTheme)
  }

  return (
    <SettingsContentLayout
      title="General Settings"
      description="Customize your experience by selecting the number of cards you want to see, the search engine you want to use and more."
    >
      <div>
        <UserInfo />
        <LayoutSettings />
        <CardsNumberSettings />

        <SettingsField title="Theme">
          <div className="flex flex-wrap gap-2">
            {themeOptions.map((option) => (
              <label
                key={option.value}
                className={
                  theme === option.value
                    ? 'flex cursor-pointer select-none items-center gap-2 rounded-full border border-button-bg bg-button-bg px-4 py-1.5 text-sm font-medium text-button-fg'
                    : 'flex cursor-pointer select-none items-center gap-2 rounded-full border border-card-border bg-transparent px-4 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary'
                }
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="theme"
                  value={option.value}
                  checked={theme === option.value}
                  onChange={() => onThemeChange(option.value)}
                />
                {option.icon}
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </SettingsField>

        <SettingsField title="Open links in a new tab">
          <SettingsToggle
            checked={openLinksNewTab}
            onChange={onOpenLinksNewTabChange}
            ariaLabel="Toggle open links in new tab"
          />
        </SettingsField>

        <SettingsField title="Add ref=hackertab.dev to opened links">
          <SettingsToggle
            checked={appendRefToLinks}
            onChange={setAppendRefToLinks}
            ariaLabel="Toggle adding ref=hackertab.dev to opened links"
          />
        </SettingsField>

        <SettingsField title="Display read posts">
          <SettingsToggle
            checked={showReadPosts}
            onChange={setShowReadPosts}
            ariaLabel="Toggle display read posts"
          />
        </SettingsField>

        <SettingsField title="Compact mode">
          <SettingsToggle
            checked={listingMode === 'compact'}
            onChange={onListingModeChange}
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
