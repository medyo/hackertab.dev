import { Button, Modal } from 'src/components/Elements'

interface LogoutModalProps {
  showModal: boolean
  title: string
  description: string
  onClose: () => void
  onConfirm: () => void
}

export const ConfirmModal = ({
  showModal,
  title,
  description,
  onClose,
  onConfirm,
}: LogoutModalProps) => {
  return (
    <Modal
      showModal={showModal}
      onClose={onClose}
      header={{
        title: title,
        className: undefined,
        icon: undefined,
      }}
      className="md:max-w-sm md:overflow-y-hidden">
      <div className="flex flex-col gap-6">
        <p className="m-0 text-base leading-relaxed">{description}</p>
        <div className="ml-auto flex flex-row gap-2.5">
          <Button onClick={onClose} size="medium">
            Cancel
          </Button>
          <Button onClick={onConfirm} size="medium">
            Confirm
          </Button>
        </div>
      </div>
    </Modal>
  )
}
