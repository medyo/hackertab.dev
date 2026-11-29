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
    <div className="flex h-screen min-h-screen flex-col gap-8 p-4 md:h-full md:min-h-0 md:p-8">
      <header className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl text-text-primary">{title}</h1>
          <p className="text-sm text-text-secondary">{description}</p>
        </div>

        {actions && <div className="flex items-center justify-between">{actions}</div>}
      </header>
      <main
        className={clsx(
          'app-scrollbar flex min-h-0 max-w-full flex-1 flex-col gap-4 overflow-y-auto pr-0 md:max-w-4xl md:pr-6',
          bodyClassName
        )}
      >
        {children}
      </main>
    </div>
  )
}
