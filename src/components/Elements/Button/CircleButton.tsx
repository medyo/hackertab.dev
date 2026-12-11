import clsx from 'clsx'
import { Spinner } from '../Spinner'

const sizes = {
  small: 'size-8 text-base',
  medium: 'size-10 text-lg',
  large: 'size-12 text-xl',
}

const variants = {
  primary: 'bg-button-bg text-button-fg hover:bg-button-bg-hover hover:text-button-fg-hover',
  darkfocus: 'bg-button-focus-bg text-button-focus-fg hover:opacity-90',
}

type CircleButtonProps = {
  className?: string
  isLoading?: boolean
  onClick: () => void
  size?: keyof typeof sizes
  variant?: keyof typeof variants
  children: React.ReactNode
}

export const CircleButton = ({
  size = 'medium',
  variant = 'primary',
  onClick,
  isLoading,
  className,
  children,
}: CircleButtonProps) => {
  return (
    <button
      disabled={isLoading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-full border-0 p-0',
        'cursor-pointer',
        'disabled:cursor-not-allowed disabled:opacity-80',
        sizes[size],
        variants[variant],
        className,
        isLoading && 'pointer-events-none'
      )}
      type="button"
      onClick={onClick}>
      {isLoading ? <Spinner size="small" /> : children}
    </button>
  )
}
