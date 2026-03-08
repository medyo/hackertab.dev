import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import { AuthModal, useAuth } from 'src/features/auth'
import { usePostStreak } from 'src/features/hits'
import { MarketingBanner } from 'src/features/MarketingBanner'
import { identifyUserStreak } from 'src/lib/analytics'
import { AuthProvider } from 'src/providers/AuthProvider'
import { Header } from './Header'

export const AppLayout = () => {
  const { isAuthModalOpen, setStreak, shouldIcrementStreak } = useAuth()
  const postStreakMutation = usePostStreak()

  useEffect(() => {
    if (shouldIcrementStreak()) {
      postStreakMutation.mutateAsync(undefined).then((data) => {
        setStreak(data.streak)
        identifyUserStreak(data.streak)
      })
    }
  }, [])

  return (
    <AuthProvider>
      <MarketingBanner />

      <div className="flex h-screen max-w-[3000px] flex-col text-text-primary xl:mx-auto [@media(min-width:1800px)]:max-w-[1800px] [@media(min-width:2048px)]:max-w-[3000px]">
        <Header />
        <AuthModal showAuth={isAuthModalOpen} />
        <React.Suspense
          fallback={
            <div className="flex h-screen w-screen items-center justify-center">
              <BeatLoader color={'#A9B2BD'} loading={true} size={15} />
            </div>
          }>
          <Outlet />
        </React.Suspense>
      </div>
    </AuthProvider>
  )
}
