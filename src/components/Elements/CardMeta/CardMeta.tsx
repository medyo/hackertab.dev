import clsx from 'clsx'

export type CardMetaContainerProps = {
  children?: React.ReactNode
  className?: string
  as?: 'p' | 'div'
  layout?: 'block' | 'row'
}

export const CardMetaContainer = ({
  children,
  className,
  as = 'div',
  layout = 'row',
}: CardMetaContainerProps) => {
  const Component = as
  return (
    <Component
      className={clsx(
        layout === 'block'
          ? 'mt-2 m-0 block p-0 text-sm text-text-secondary'
          : 'mt-2 m-0 flex flex-row flex-wrap items-center',
        className
      )}>
      {children}
    </Component>
  )
}

type CardMetaItemProps = {
  children: React.ReactNode
  icon?: React.ReactNode
  className?: string
  iconClassName?: string
  noWrap?: boolean
} & React.HTMLAttributes<HTMLSpanElement>

export const CardMetaItem = ({
  children,
  icon,
  className,
  iconClassName,
  noWrap = false,
  ...props
}: CardMetaItemProps) => {
  return (
    <span
      {...props}
      className={clsx(
        'mb-1 mr-4 text-xs text-text-secondary',
        noWrap && 'whitespace-nowrap',
        className
      )}>
      {icon && (
        <span
          className={clsx(
            'mr-1.5 inline-block align-[-0.125em] text-text-secondary',
            iconClassName
          )}>
          {icon}
        </span>
      )}
      {children}
    </span>
  )
}

type CardCompactCounterProps = {
  icon: React.ReactNode
  value: React.ReactNode
  className?: string
}

export const CardCompactCounter = ({ icon, value, className }: CardCompactCounterProps) => {
  return (
    <span
      className={clsx(
        'mr-1 flex w-8 min-w-8 flex-col items-center text-center text-text-secondary',
        className
      )}>
      <span className="leading-none">{icon}</span>
      <span className="mt-1 text-sm leading-none">{value}</span>
    </span>
  )
}
