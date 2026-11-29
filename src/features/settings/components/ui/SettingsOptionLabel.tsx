type SettingsOptionLabelProps = {
  icon: React.ReactNode
  label: React.ReactNode
}

export const SettingsOptionLabel = ({ icon, label }: SettingsOptionLabelProps) => (
  <div className="flex items-center gap-2">
    {icon}
    {label}
  </div>
)
