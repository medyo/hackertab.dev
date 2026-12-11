import { ReactNode } from 'react'
import { FiAlertCircle, FiAlertTriangle, FiCheckCircle, FiInfo, FiX } from 'react-icons/fi'
import toast from 'react-simple-toasts'
import 'react-simple-toasts/dist/style.css'
import './toast.css'

export type ToastVariant = 'success' | 'error' | 'warning' | 'info'

const variants = {
  success: FiCheckCircle,
  error: FiAlertCircle,
  warning: FiAlertTriangle,
  info: FiInfo,
}

type ToastProps = {
  children: ReactNode
  variant?: ToastVariant
  onClose?: () => void
}

export const Toast = ({ children, variant = 'info', onClose }: ToastProps) => {
  const Icon = variants[variant]

  return (
    <div
      role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'}
      aria-atomic="true"
      className="ht-toast"
      data-variant={variant}>
      <span className="ht-toast__icon">
        <Icon aria-hidden="true" />
      </span>
      <div className="ht-toast__message">{children}</div>
      {onClose && (
        <button
          type="button"
          className="ht-toast__close"
          aria-label="Dismiss notification"
          onClick={onClose}>
          <FiX aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export type ShowToastOptions = {
  variant?: ToastVariant
  duration?: number
}

export const showToast = (
  message: ReactNode,
  { variant = 'info', duration = 4000 }: ShowToastOptions = {}
) => {
  const notification = toast(message, {
    duration,
    className: 'ht-toast-shell',
    clickClosable: false,
    position: 'bottom-right',
    maxVisibleToasts: 3,
    render: (content) => (
      <Toast variant={variant} onClose={() => notification.close()}>
        {content}
      </Toast>
    ),
  })
  return notification
}
