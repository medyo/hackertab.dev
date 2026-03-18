import { clsx } from 'clsx'
import { useCallback, useEffect, useState } from 'react'
import { BsFillBookmarksFill, BsFillGearFill, BsMoonFill } from 'react-icons/bs'
import { CgTab } from 'react-icons/cg'
import { IoMdSunny } from 'react-icons/io'
import { MdDoDisturbOff } from 'react-icons/md'
import { RiDashboardHorizontalFill } from 'react-icons/ri'
import { TfiLayoutColumn4Alt } from 'react-icons/tfi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AvatarPlaceholder from 'src/assets/icons/avatar.svg?react'
import StreakIcon from 'src/assets/icons/fire_icon.svg?react'
import HackertabLogo from 'src/assets/logo.svg?react'
import { UserTags } from 'src/components/Elements/UserTags'
import { useAuth } from 'src/features/auth'
import { Changelog } from 'src/features/changelog'
import {
  identifyUserTheme,
  trackDNDDisable,
  trackDisplayTypeChange,
  trackThemeSelect,
} from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { useUiStore } from 'src/stores/ui'
import { Button, CircleButton } from '../Elements'
import { SearchEngineBar } from '../Elements/SearchBar/SearchEngineBar'
export const Header = () => {
  const { openAuthModal, user, isConnected, isConnecting } = useAuth()

  const [themeIcon, setThemeIcon] = useState(<BsMoonFill />)
  const dndOverlayVisible = useUiStore((state) => state.dndOverlayVisible)
  const { theme, setTheme, setDNDDuration, isDNDModeActive, layout, setLayout } =
    useUserPreferences()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.add(theme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.replace('dark', theme)
      setThemeIcon(<BsMoonFill />)
    } else if (theme === 'dark') {
      document.documentElement.classList.replace('light', theme)
      setThemeIcon(<IoMdSunny />)
    }
  }, [theme])

  const onThemeChange = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    trackThemeSelect(newTheme)
    identifyUserTheme(newTheme)
  }, [theme, setTheme])

  const onLayoutChange = useCallback(() => {
    const newLayout = layout === 'cards' ? 'grid' : 'cards'
    trackDisplayTypeChange(newLayout)
    setLayout(newLayout)
  }, [layout, setLayout])

  const onSettingsClick = useCallback(() => {
    navigate('/settings/general')
  }, [navigate])

  const onUnpauseClicked = useCallback(() => {
    trackDNDDisable()
    setDNDDuration('never')
  }, [setDNDDuration])

  return (
    <>
      <header className="sticky top-0 z-[1] mx-[1%] mt-2.5 flex min-h-12 flex-row flex-wrap items-center gap-2.5">
        <span className="order-1 mr-auto inline-flex h-10 items-center gap-1 !rounded-none !bg-transparent !p-0 text-[var(--app-name-text-color)] md:order-none md:mr-0">
          <span className="inline-flex items-center text-2xl">
            <CgTab />
          </span>
          <Link to="/" className="inline-flex items-center leading-none">
            <HackertabLogo
              aria-label="hackertab.dev"
              className="inline-block h-4 w-auto fill-[var(--app-name-text-color)]"
            />
          </Link>
          <Changelog />
        </span>
        <div
          className={`flex h-10 flex-1 items-center transition-[opacity,transform,visibility] duration-300 ${
            dndOverlayVisible ? 'invisible translate-y-[5px] opacity-0' : ''
          }`}>
          <SearchEngineBar />
        </div>
        <div className="order-2 ml-auto inline-flex flex-row content-center gap-2 md:hidden">
          <CircleButton onClick={onSettingsClick}>
            <BsFillGearFill />
          </CircleButton>
        </div>
        <div className="order-2 ml-auto hidden flex-row content-center gap-2 md:inline-flex md:order-none">
          {isDNDModeActive() && (
            <Button onClick={onUnpauseClicked} className="font-bold">
              <MdDoDisturbOff />
              Unpause
            </Button>
          )}

          <CircleButton onClick={onSettingsClick}>
            <BsFillGearFill />
          </CircleButton>
          <CircleButton onClick={onLayoutChange}>
            {layout === 'cards' ? <RiDashboardHorizontalFill /> : <TfiLayoutColumn4Alt />}
          </CircleButton>
          <CircleButton onClick={onThemeChange} variant="darkfocus">
            {themeIcon}
          </CircleButton>
          <CircleButton onClick={() => navigate('/settings/bookmarks')}>
            <BsFillBookmarksFill />
          </CircleButton>
          <CircleButton
            isLoading={isConnecting}
            className={clsx('relative', !isConnected && 'overflow-hidden')}
            onClick={() => {
              if (isConnected) {
                navigate('/settings/general')
              } else {
                openAuthModal()
              }
            }}>
            {isConnected ? (
              <>
                <img
                  className="h-10 w-10 rounded-full border-2 border-[#ff8f1f]"
                  src={user?.imageURL}
                />
                <div className="absolute bottom-[-8px] left-0 right-0 inline-block text-white">
                  <span className="relative inline-flex items-center justify-center rounded-xl border-2 border-bg bg-[#f88e0c] px-1.5 py-px pl-[22px] text-[11px] font-bold text-white">
                    <StreakIcon className="absolute left-0 top-[-2px] w-[2.2em] drop-shadow-[0_-4px_4px_rgb(0_0_0_/_0.4)]" />{' '}
                    {user?.streak || 1}
                  </span>
                </div>
              </>
            ) : (
              <AvatarPlaceholder className="mt-2.5 h-9 w-9 rounded-full" />
            )}
          </CircleButton>
        </div>
        {location.pathname === '/' && <UserTags />}
      </header>
    </>
  )
}
