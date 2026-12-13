import clsx from 'clsx'
import { ControlledMenu, MenuItem, useHover, useMenuState } from '@szhsin/react-menu'
import { useRef } from 'react'
import { CARD_MENU_CLASS, CARD_MENU_ITEM_CLASS } from './CardSettings'

type CardHeaderPillProps = {
  children: React.ReactNode
  className?: string
  label?: string
  options?: { label: string; value: string }[]
  value?: string
  onSelect?: (value: string) => void
}

export const CardHeaderPill = ({
  children,
  className,
  label,
  options,
  value,
  onSelect,
}: CardHeaderPillProps) => {
  const anchorRef = useRef<HTMLButtonElement>(null!)
  const [menuProps, toggleMenu] = useMenuState({ transition: true })
  const { anchorProps, hoverProps } = useHover(menuProps.state, toggleMenu)
  const pillClassName = clsx(
    'max-w-20 overflow-hidden text-ellipsis whitespace-nowrap rounded-full border border-tag-outline bg-chip-bg px-1.5 py-px text-sm',
    className
  )

  if (!options || !onSelect) {
    return <span className={pillClassName}>{children}</span>
  }

  return (
    <>
      <button
        {...anchorProps}
        ref={anchorRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={menuProps.state === 'open' || menuProps.state === 'opening'}
        className={clsx(
          pillClassName,
          'cursor-pointer transition-colors hover:bg-card-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
        )}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            toggleMenu(true)
          }
        }}
      >
        {children}
      </button>
      <ControlledMenu
        {...menuProps}
        {...hoverProps}
        anchorRef={anchorRef}
        aria-label={label}
        menuClassName={CARD_MENU_CLASS}
        portal
        direction="bottom"
        align="start"
        onClose={(event) => {
          toggleMenu(false)
          if (event.key) anchorRef.current?.focus()
        }}
      >
        {options.map((option) => (
          <MenuItem
            key={option.value}
            className={CARD_MENU_ITEM_CLASS}
            type="radio"
            checked={value === option.value}
            value={option.value}
            onClick={() => onSelect(option.value)}
          >
            {option.label}
          </MenuItem>
        ))}
      </ControlledMenu>
    </>
  )
}
