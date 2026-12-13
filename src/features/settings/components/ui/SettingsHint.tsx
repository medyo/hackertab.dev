import clsx from 'clsx'

type SettingsHintProps = {
  children: React.ReactNode
  className?: string
}

export const SettingsHint = ({ children, className }: SettingsHintProps) => (
  <div className={clsx('mt-3 text-xs', className)}>{children}</div>
)
