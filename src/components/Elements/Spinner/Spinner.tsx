import clsx from 'clsx'

const sizes = {
  small: 'size-5',
  medium: 'size-10',
  large: 'size-12',
}

export type SpinnerProps = {
  size?: keyof typeof sizes
  className?: string
}

export const Spinner = ({ size = 'medium', className = '' }: SpinnerProps) => {
  return (
    <div
      className={clsx(
        'relative inline-block rounded-full border-2 border-transparent border-t-current border-r-current border-b-current',
        'animate-spin-slow',
        className,
        sizes[size]
      )}></div>
  )
}
