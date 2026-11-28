import clsx from 'clsx'

type CardHeaderPillProps = {
  children: React.ReactNode
  className?: string
}

export const CardHeaderPill = ({ children, className }: CardHeaderPillProps) => {
  return (
    <span
      className={clsx(
        'max-w-20 overflow-hidden text-ellipsis whitespace-nowrap rounded-full border border-tag-outline bg-chip-bg px-1.5 py-px text-sm',
        className
      )}>
      {children}
    </span>
  )
}
