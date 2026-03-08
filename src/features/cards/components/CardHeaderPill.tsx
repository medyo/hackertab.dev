import clsx from 'clsx'

type CardHeaderPillProps = {
  children: React.ReactNode
  className?: string
}

export const CardHeaderPill = ({ children, className }: CardHeaderPillProps) => {
  return (
    <span
      className={clsx(
        'max-w-20 overflow-hidden text-ellipsis whitespace-nowrap rounded-full border border-transparent bg-chip-bg px-1.5 py-px text-sm dark:border-chip-border',
        className
      )}>
      {children}
    </span>
  )
}
