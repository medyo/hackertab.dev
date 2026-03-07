import clsx from 'clsx'

type SettingsContentLayoutProps = {
  title: string
  description: string
  children: React.ReactNode
  actions?: React.ReactNode
  bodyClassName?: string
}

export const SettingsContentLayout = ({
  title,
  description,
  actions,
  children,
  bodyClassName,
}: SettingsContentLayoutProps) => {
  return (
    <div className="flex h-full flex-col gap-8 p-4 md:p-8">
      <header className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="m-0 p-0 text-2xl text-text-primary">{title}</h1>
          <p className="m-0 p-0 text-sm text-text-secondary">{description}</p>
        </div>

        {actions && <div className="flex items-center justify-between">{actions}</div>}
      </header>
      <main
        className={clsx(
          'settings-body scrollable flex flex-1 max-w-full flex-col gap-4 overflow-y-auto pr-0 md:max-w-4xl md:pr-6',
          bodyClassName
        )}>
        {children}
      </main>
    </div>
  )
}
