import { clsx } from 'clsx'
import { useCallback, useEffect, useState } from 'react'
import { BsFillBookmarksFill, BsFillGearFill } from 'react-icons/bs'
import { CgTab } from 'react-icons/cg'
import { FaCrown } from 'react-icons/fa'
import { HiMenuAlt2 } from 'react-icons/hi'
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
import { useRemoteConfigStore } from 'src/features/remoteConfig'
import { trackDNDDisable, trackDisplayTypeChange } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { useUiStore } from 'src/stores/ui'
import { applyThemePreference } from 'src/utils/ThemeUtils'
import { lazyImport } from 'src/utils/lazyImport'
import { Button, CircleButton } from '../Elements'
import { SearchEngineBar } from '../Elements/SearchBar/SearchEngineBar'

const { DonateModal } = lazyImport(() => import('src/features/donate'), 'DonateModal')

export const Header = () => {
  const { openAuthModal, user, isConnected, isConnecting } = useAuth()
  const [openDonateModal, setOpenDonateModal] = useState(false)
  const paywall = useRemoteConfigStore((state) => state.paywall)
  const dndOverlayVisible = useUiStore((state) => state.dndOverlayVisible)
  const setSettingsDrawerOpen = useUiStore((state) => state.setSettingsDrawerOpen)
  const { theme, setDNDDuration, isDNDModeActive, layout, setLayout } = useUserPreferences()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => applyThemePreference(theme), [theme])

  const onLayoutChange = useCallback(() => {
    const newLayout = layout === 'cards' ? 'grid' : 'cards'
    trackDisplayTypeChange(newLayout)
    setLayout(newLayout)
  }, [layout, setLayout])

  const onSettingsClick = useCallback(() => navigate('/settings/general'), [navigate])

  const onUnpauseClicked = useCallback(() => {
    trackDNDDisable()
    setDNDDuration('never')
  }, [setDNDDuration])

  return (
    <>
      <header className="sticky top-0 z-[1] mx-[1%] mt-2.5 flex min-h-12 shrink-0 flex-row flex-wrap items-center gap-2.5">
        {location.pathname.startsWith('/settings') && (
          <div className="order-1 md:hidden">
            <CircleButton onClick={() => setSettingsDrawerOpen(true)}>
              <HiMenuAlt2 />
            </CircleButton>
          </div>
        )}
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
          className={clsx(
            'order-3 hidden h-10 w-full flex-none items-center transition-[opacity,transform,visibility] duration-300 md:order-none md:flex md:w-auto md:flex-1',
            dndOverlayVisible && 'invisible translate-y-[5px] opacity-0'
          )}>
          <SearchEngineBar />
        </div>

        {!location.pathname.startsWith('/settings') && (
          <div className="order-2 ml-auto inline-flex flex-row content-center gap-2 md:hidden">
            <CircleButton onClick={onSettingsClick}>
              <BsFillGearFill />
            </CircleButton>
          </div>
        )}

        <div className="order-2 ml-auto hidden flex-row content-center gap-2 md:order-none md:inline-flex">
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
          <CircleButton onClick={() => navigate('/settings/bookmarks')}>
            <BsFillBookmarksFill />
          </CircleButton>
          <CircleButton
            isLoading={isConnecting}
            className={clsx('relative', !isConnected && 'overflow-hidden')}
            onClick={() => (isConnected ? navigate('/settings/general') : openAuthModal())}>
            {isConnected ? (
              <>
                <img
                  className="h-10 w-10 rounded-full border-2 border-[#ff8f1f]"
                  src={user?.imageURL}
                  alt="Profile"
                />
                <div className="absolute bottom-[-8px] left-0 right-0 inline-block leading-[1.15] text-white">
                  <span className="inline-flex items-center justify-center rounded-xl border-2 border-background bg-[#f88e0c] px-1.5 py-px pl-[22px] text-[11px] font-bold text-white">
                    <StreakIcon className="absolute left-[-1.5px] top-[-1.5px] w-[2em] drop-shadow-[0_-4px_4px_rgb(0_0_0_/_0.4)]" />{' '}
                    {user?.streak || 1}
                  </span>
                </div>
              </>
            ) : (
              <AvatarPlaceholder className="mt-2.5 h-9 w-9 rounded-full" />
            )}
          </CircleButton>
          {paywall?.enabled && (
            <Button
              onClick={() => setOpenDonateModal(true)}
              variant="primary"
              className="font-bold">
              <FaCrown />
              {paywall.headerCta}
            </Button>
          )}
        </div>

        {openDonateModal && <DonateModal setModalOpen={setOpenDonateModal} />}
        {location.pathname === '/' && <UserTags />}
      </header>
    </>
  )
}
