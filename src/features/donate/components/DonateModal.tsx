import ReactModal from 'react-modal'
import {
  MODAL_OVERLAY_CLASS,
  MODAL_SCREEN_CONTENT_CLASS,
} from 'src/components/Elements/Modal/modalStyles'
import { DonateView } from './DonateView'

type DonateModalProps = {
  setModalOpen: (open: boolean) => void
}
export const DonateModal = ({ setModalOpen }: DonateModalProps) => {
  return (
    <ReactModal
      isOpen={true}
      ariaHideApp={false}
      shouldCloseOnEsc={false}
      shouldCloseOnOverlayClick={false}
      shouldFocusAfterRender={false}
      className={`${MODAL_SCREEN_CONTENT_CLASS} md:!w-fit md:!max-w-[400px] md:!p-0`}
      style={{
        overlay: {
          zIndex: 3,
        },
      }}
      overlayClassName={MODAL_OVERLAY_CLASS}
    >
      <DonateView setModalOpen={setModalOpen} />
    </ReactModal>
  )
}
