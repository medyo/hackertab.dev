import clsx from 'clsx'
import React from 'react'
import { Spinner } from '../Spinner'
const sizes = {
  small: 'px-3 py-1 text-sm',
  medium: 'h-10 px-4 text-lg',
  large: 'px-8 py-4 text-xl',
}

const variants = {
  default: 'bg-button-bg text-button-fg hover:bg-button-bg-hover hover:text-button-fg-hover',
}

type ButtonProps = {
  children: React.ReactNode
  onClick: () => void
  className?: string
  size?: keyof typeof sizes
  variant?: keyof typeof variants
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  isLoading?: boolean
}
export const Button = ({
  size = 'medium',
  variant = 'default',
  onClick,
  className,
  startIcon,
  endIcon,
  children,
  isLoading = false,
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        'relative inline-flex items-center justify-center gap-2 rounded-full border-0 text-center',
        'cursor-pointer',
        variants[variant],
        'disabled:cursor-not-allowed disabled:opacity-80',
        sizes[size],
        className,
        isLoading && 'pointer-events-none'
      )}
      type="button"
      onClick={onClick}
      disabled={isLoading}>
      {isLoading ? <Spinner size="small" /> : startIcon}
      {children}
      {endIcon}
    </button>
  )
}
