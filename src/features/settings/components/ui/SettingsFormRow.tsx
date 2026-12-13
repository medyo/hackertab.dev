import clsx from 'clsx'

type SettingsFormRowProps = {
  children: React.ReactNode
  className?: string
}

export const SettingsFormRow = ({ children, className }: SettingsFormRowProps) => (
  <div className={clsx('flex flex-col items-stretch gap-2 sm:flex-row sm:items-center', className)}>
    {children}
  </div>
)
