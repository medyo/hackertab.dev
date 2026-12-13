import { clsx } from 'clsx'

const variants = {
  information: 'bg-information-panel-bg text-information-panel-fg',
  warning: 'bg-warning/15 text-warning',
}
type PanelProps = {
  title: string | React.ReactNode
  body: string | React.ReactNode
  variant: keyof typeof variants
}

export const Panel = ({ title, body, variant = 'information' }: PanelProps) => {
  return (
    <div
      className={clsx(
        'snap-start',
        'flex h-52 flex-col gap-3 px-4 py-4',
        variants[variant]
      )}>
      <h3 className="inline-flex gap-1.5 text-base font-semibold">{title}</h3>
      <p className="text-sm leading-5">{body}</p>
    </div>
  )
}
