import { useEffect } from 'react'
import ReactModal from 'react-modal'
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
      className="relative h-screen w-full overflow-y-auto bg-card-bg p-6 [scrollbar-color:var(--scrollbar-accent-color)_var(--scrollbar-background-color)] [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-[var(--scrollbar-background-color)] [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-accent-color)] [&::-webkit-scrollbar-thumb:hover]:bg-card-header-fg md:absolute md:left-1/2 md:top-1/2 md:h-auto md:max-h-screen md:w-full md:max-w-2xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-lg md:shadow-2xl"
      style={{
        overlay: {
          zIndex: 3,
        },
      }}
      overlayClassName="fixed inset-0 bg-overlay backdrop-blur-sm">
      <div className="pt-6">
        <HelloTab />
      </div>
    </ReactModal>
  )
}
