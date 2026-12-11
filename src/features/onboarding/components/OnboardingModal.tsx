import { useEffect } from 'react'
import ReactModal from 'react-modal'
import BeatLoader from 'react-spinners/BeatLoader'
import { MODAL_OVERLAY_CLASS, MODAL_SCREEN_CONTENT_CLASS } from 'src/components/Elements'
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
      className={MODAL_SCREEN_CONTENT_CLASS}
      overlayClassName={MODAL_OVERLAY_CLASS}
    >
      <div className="pt-6">
        {hasRemoteConfig ? (
          <HelloTab />
        ) : (
          <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 px-8 text-center text-text-secondary">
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
