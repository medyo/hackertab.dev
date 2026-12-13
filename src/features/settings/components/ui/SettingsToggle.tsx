import clsx from 'clsx'

type SettingsToggleProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  ariaLabel?: string
}

export const SettingsToggle = ({ checked, onChange, ariaLabel }: SettingsToggleProps) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className={clsx(
        'relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full border-0 p-0 outline-none transition-colors',
        checked ? 'bg-primary' : 'bg-card-divider'
      )}
      onClick={() => onChange(!checked)}>
      <span
        className={clsx(
          'inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform',
          checked ? 'translate-x-5' : 'translate-x-0.5'
        )}
      />
    </button>
  )
}
