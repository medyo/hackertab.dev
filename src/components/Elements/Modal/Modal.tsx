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
        <header className="mb-4 flex items-start justify-between gap-4">
          <h1
            className={clsx(
              'm-0 flex min-w-0 flex-1 items-start gap-2 text-xl text-text-primary',
              header.className
            )}
          >
            {header.icon && <span className="inline-flex shrink-0 pt-1">{header.icon}</span>}
            <span className="min-w-0 [overflow-wrap:anywhere]">{header.title}</span>
          </h1>
          <button
            type="button"
            className="-mr-2 -mt-2 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-text-primary hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            onClick={() => onClose()}
            aria-label="Close dialog"
          >
            <VscClose size="24" />
          </button>
        </header>

        {children}
      </div>
    </ReactModal>
  )
}
