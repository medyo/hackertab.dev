import clsx from 'clsx'
import { VscClose } from 'react-icons/vsc'
import ReactModal from 'react-modal'
import { MODAL_CONTENT_CLASS, MODAL_OVERLAY_CLASS } from './modalStyles'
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
      className={clsx(MODAL_CONTENT_CLASS, 'max-h-[80vh]', className)}
      overlayClassName={MODAL_OVERLAY_CLASS}
    >
      <div>
        <header className="relative mb-4 flex items-center justify-between">
          <h1
            className={clsx(
              'inline-flex w-full items-center gap-2 text-xl text-text-primary',
              header.className
            )}
          >
            {header.icon}
            {header.title}
          </h1>
          <button
            className="absolute right-0 top-0 flex cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-text-primary hover:opacity-70"
            onClick={() => onClose()}
            aria-label="Close share modal"
          >
            <VscClose size="24" />
          </button>
        </header>

        {children}
      </div>
    </ReactModal>
  )
}
