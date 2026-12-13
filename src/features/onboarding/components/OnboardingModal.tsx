import { useEffect } from 'react'
import ReactModal from 'react-modal'
import BeatLoader from 'react-spinners/BeatLoader'
import { MODAL_OVERLAY_CLASS } from 'src/components/Elements'
import { Button } from 'src/components/Elements'
import { useRemoteConfigStatus, useRemoteConfigStore } from 'src/features/remoteConfig'
import { trackOnboardingStart } from 'src/lib/analytics'
import { HelloTab } from './steps/HelloTab'

export const OnboardingModal = () => {
  const hasRemoteConfig = useRemoteConfigStore((state) => state.hasRemoteConfig)
  const { isLoading, isError, retry } = useRemoteConfigStatus()

  useEffect(() => {
    trackOnboardingStart()
  }, [])

  return (
    <ReactModal
      isOpen={true}
      ariaHideApp={false}
      shouldCloseOnEsc={false}
      shouldCloseOnOverlayClick={false}
      shouldFocusAfterRender={false}
      contentLabel="Onboarding"
      className="app-scrollbar relative h-dvh w-full overflow-y-auto overscroll-contain bg-card-bg px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] md:absolute md:left-1/2 md:top-1/2 md:h-auto md:max-h-dvh md:max-w-2xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-lg md:p-6 md:shadow-2xl"
      overlayClassName={MODAL_OVERLAY_CLASS}
    >
      <div className="md:pt-6">
        {hasRemoteConfig ? (
          <HelloTab />
        ) : (
          <div className="flex min-h-[min(400px,70dvh)] flex-col items-center justify-center gap-4 px-2 text-center text-text-secondary md:px-8">
            {isLoading && <BeatLoader color={'#A9B2BD'} loading={true} size={15} />}
            {isError && (
              <>
                <p className="m-0 font-semibold text-text-primary">Could not load topics</p>
                <p className="m-0 text-sm">
                  Something went wrong. Reload the page to try again. If the issue persists, clear
                  the app’s stored data and reload. This will reset your local preferences.
                </p>
                <div className="flex gap-2">
                  <Button size="small" onClick={retry}>
                    Try again
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </ReactModal>
  )
}
