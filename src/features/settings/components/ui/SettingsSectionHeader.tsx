type SettingsSectionHeaderProps = {
  title: string
  description: string
}

export const SettingsSectionHeader = ({ title, description }: SettingsSectionHeaderProps) => {
  return (
    <header className="flex items-center justify-between">
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl text-text-primary">{title}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
      </div>
    </header>
  )
}
