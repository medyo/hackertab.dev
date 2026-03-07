import clsx from 'clsx'
import { VscClose } from 'react-icons/vsc'
import ReactModal from 'react-modal'
type ModalProps = {
  showModal: boolean
  onClose: () => void
  className?: string
  header: {
    title: string
    className?: string
    icon?: React.ReactNode
  }
  children: React.ReactNode
}
export const Modal = ({ showModal, className, header, onClose, children }: ModalProps) => {
  return (
    <ReactModal
      isOpen={showModal}
      ariaHideApp={false}
      shouldCloseOnEsc={true}
      shouldCloseOnOverlayClick={true}
      shouldFocusAfterRender={false}
      onRequestClose={onClose}
      className={clsx(
        'relative h-screen w-full overflow-y-auto bg-card-bg p-6',
        'md:absolute md:left-1/2 md:top-1/2 md:h-auto md:max-h-screen md:w-full md:max-w-2xl md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-lg md:shadow-2xl',
        className
      )}
      style={{
        content: {
          maxHeight: '80vh',
        },
        overlay: {
          zIndex: 3,
        },
      }}
      overlayClassName="fixed inset-0 bg-overlay backdrop-blur-sm">
      <div>
        <header className="relative mb-4 flex items-center justify-between">
          <h1
            className={clsx(
              'inline-flex w-full items-center gap-2 p-0 text-xl text-text-primary',
              header.className
            )}>
            {header.icon}
            {header.title}
          </h1>
          <button
            className="absolute right-0 top-0 m-0 flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-text-primary hover:opacity-70"
            onClick={() => onClose()}
            aria-label="Close share modal">
            <VscClose size="24" />
          </button>
        </header>

        {children}
      </div>
    </ReactModal>
  )
}
