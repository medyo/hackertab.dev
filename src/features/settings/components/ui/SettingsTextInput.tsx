import clsx from 'clsx'

type SettingsTextInputProps = React.InputHTMLAttributes<HTMLInputElement>

export const SettingsTextInput = ({ className, ...props }: SettingsTextInputProps) => (
  <input
    className={clsx(
      'w-full flex-1 rounded-full border border-border bg-card-header-bg px-4 py-1.5 text-sm text-text-primary outline-none',
      className
    )}
    {...props}
  />
)
