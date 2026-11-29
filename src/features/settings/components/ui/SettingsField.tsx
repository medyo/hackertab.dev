import clsx from 'clsx'

type SettingsFieldProps = {
  title: React.ReactNode
  children: React.ReactNode
  className?: string
  titleClassName?: string
  contentClassName?: string
}

export const SettingsField = ({
  title,
  children,
  className,
  titleClassName,
  contentClassName,
}: SettingsFieldProps) => {
  return (
    <div
      className={clsx(
        'flex flex-col items-start justify-between border-b border-card-divider py-2.5 md:flex-row md:items-center',
        className
      )}
    >
      <div className={clsx('mr-2 w-full self-start text-text-primary md:w-72', titleClassName)}>
        {title}
      </div>
      <div className={clsx('mt-1.5 w-full flex-1 md:mt-0', contentClassName)}>{children}</div>
    </div>
  )
}
