import { useEffect } from 'react'
import ReactModal from 'react-modal'
import { MODAL_OVERLAY_CLASS, MODAL_SCREEN_CONTENT_CLASS } from 'src/components/Elements'
import { trackOnboardingStart } from 'src/lib/analytics'
import { HelloTab } from './steps/HelloTab'

export const OnboardingModal = () => {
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
        <HelloTab />
      </div>
    </ReactModal>
  )
}
