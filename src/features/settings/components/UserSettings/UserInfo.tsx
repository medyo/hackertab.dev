import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { IoCheckmarkOutline } from 'react-icons/io5'
import { MdWorkspacePremium } from 'react-icons/md'
import AvatarPlaceholder from 'src/assets/icons/avatar.svg?react'
import StreakIcon from 'src/assets/icons/fire_icon.svg?react'
import { Button, ConfirmModal } from 'src/components/Elements'
import { useAuth } from 'src/features/auth'
import { pluralize } from 'src/utils/String'
import { SettingsField } from '../ui'

export const UserInfo = () => {
  const { user } = useAuth()
  const { logout, providerId, openAuthModal } = useAuth()
  const providerName = providerId?.split('.')[0] || 'Unknown'
  const [showLogout, setShowLogout] = useState(false)

  if (!user) {
    return (
      <SettingsField
        className="py-5"
        titleClassName="md:w-auto"
        contentClassName="hidden"
        title={
          <div className="flex flex-row gap-2">
            <AvatarPlaceholder className="h-12 w-12 self-start rounded-full" />
            <div className="flex flex-col gap-2">
              <div className="font-semibold">
                Join <b>Hackertab</b>
              </div>
              <div className="text-sm opacity-90">
                Create a free account on <b>Hackertab</b> to sync, save bookmarks, and earn rewards.
              </div>
              <div className="mt-1.5">
                <Button className="logoutBtn" onClick={() => openAuthModal()} size="small">
                  Connect
                </Button>
              </div>
            </div>
          </div>
        }>
        <></>
      </SettingsField>
    )
  }

  return (
    <SettingsField
      className="py-5"
      titleClassName="md:w-auto"
      contentClassName="md:mt-0"
      title={
        <div className="flex flex-row gap-2">
          {user?.imageURL && <img src={user.imageURL} className="h-12 w-12 self-start rounded-full" />}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1 font-semibold">
              <span>{user.name}</span>
              {user.isSupporter && <MdWorkspacePremium className="shrink-0" />}
            </div>
            <div className="flex flex-row items-center gap-1 text-sm opacity-90">
              {providerId == 'github.com' ? (
                <FaGithub size={18} />
              ) : providerId == 'google.com' ? (
                <FcGoogle size={18} />
              ) : null}
              Connected with <span className="capitalize">{providerName}</span>
            </div>
            <div className="mt-1.5">
              <Button className="logoutBtn" onClick={() => setShowLogout(true)} size="small">
                Logout
              </Button>
            </div>
          </div>
        </div>
      }>
      <ConfirmModal
        showModal={showLogout}
        title="Confirm logout"
        description="Are you sure you want to logout?"
        onClose={() => setShowLogout(false)}
        onConfirm={logout}
      />

      <div className="flex flex-col self-start gap-4">
        <p className="text-sm">
          You're on{' '}
          <span className="font-black text-warning">
            <StreakIcon className="relative top-0.5 inline-block w-6 align-bottom" />{' '}
            {pluralize(user.streak || 1, 'day')} streak
          </span>
        </p>
        <div>
          <ul className="relative flex list-none flex-row overflow-hidden before:absolute before:top-2 before:block before:h-px before:w-full before:bg-card-divider before:content-['']">
            {Array.from({ length: 5 }, (_, i) => {
              const streak = user.streak || 1
              if (i < streak) {
                return (
                  <li
                    key={`day-${i}`}
                    className="relative z-10 flex w-12 items-center justify-start text-white last:w-auto before:absolute before:-z-10 before:block before:h-0.5 before:w-full before:bg-success before:content-['']">
                    <span className="relative z-20 h-4 w-4 rounded-full border-2 border-success bg-success">
                      <IoCheckmarkOutline />
                    </span>
                  </li>
                )
              } else {
                return (
                  <li
                    key={`day-${i}`}
                    className="relative z-10 flex w-12 items-center justify-start text-white last:w-auto before:absolute before:-z-10 before:block before:h-0.5 before:w-full before:bg-card-divider before:content-['']">
                    <span className="relative z-20 h-4 w-4 rounded-full border border-card-divider bg-card-divider"></span>
                  </li>
                )
              }
            })}
          </ul>
        </div>
      </div>
    </SettingsField>
  )
}
