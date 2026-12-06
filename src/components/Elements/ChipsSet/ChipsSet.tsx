import clsx from 'clsx'
import { cloneElement, isValidElement, ReactElement, useEffect, useState } from 'react'
import { IoIosClose } from 'react-icons/io'
import { Option } from 'src/types'
type ChipProps = {
  option: Option
  onSelect: (option: Option) => void
  onRemove?: (option: Option) => void
  active: boolean
  isAlternativeColor: boolean
}

const Chip = ({ option, onSelect, onRemove, active = false, isAlternativeColor }: ChipProps) => {
  const activeTextClass = isAlternativeColor ? 'text-chip-alt-active-fg' : 'text-chip-active-fg'
  const inactiveTextClass = 'text-chip-fg'
  const chipBackgroundClass = active
    ? isAlternativeColor
      ? 'bg-chip-alt-active-bg'
      : 'bg-chip-active-bg'
    : isAlternativeColor
    ? 'bg-chip-alt-bg'
    : 'bg-chip-bg'

  const icon = option.icon
    ? isValidElement(option.icon)
      ? cloneElement(option.icon as ReactElement<any>, {
          className: clsx(
            (option.icon as ReactElement<{ className?: string }>).props.className,
            'size-4'
          ),
          style: {
            ...((option.icon as ReactElement<any>).props.style || {}),
            ...(!(option.icon as ReactElement<any>).props.color && {
              color: 'var(--tag-background-color)',
            }),
          },
        })
      : option.icon
    : null

  return (
    <div
      className={clsx(
        'flex items-stretch justify-between rounded-full border border-transparent font-medium',
        'hover:brightness-95',
        chipBackgroundClass
      )}>
      <button
        type="button"
        className={clsx(
          'flex flex-1 cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent px-3 py-1.5 text-base font-medium leading-none [font-family:inherit]',
          {
            'pr-0': option.removeable && onRemove,
            [activeTextClass]: active,
            [inactiveTextClass]: !active,
          }
        )}
        onClick={() => onSelect(option)}>
        {icon && (
          <span className="inline-flex size-5 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 text-black">
            {icon}
          </span>
        )}
        {option.label}
      </button>
      {option.removeable && onRemove && (
        <button
          type="button"
          aria-label={`Remove ${option.label}`}
          title={`Remove ${option.label}`}
          className="ml-auto inline-flex cursor-pointer items-center justify-center rounded-r-full border-0 bg-transparent py-1.5 pl-2 pr-3"
          onClick={() => onRemove(option)}>
          <IoIosClose
            className={clsx('size-4', {
              [activeTextClass]: active,
              'text-chip-delete-fg': !active,
            })}
          />
        </button>
      )}
    </div>
  )
}
type ChangeAction = {
  option: Option
  action: 'ADD' | 'REMOVE'
}
type ChipsSetProps = {
  options: Option[]
  className?: string
  defaultValues?: string[]
  canSelectMultiple?: boolean
  onChange?: (changes: ChangeAction, options: Option[]) => void
  onRemove?: (option: Option) => void
}

export const ChipsSet = ({
  className,
  options,
  canSelectMultiple = false,
  onChange,
  onRemove,
  defaultValues,
}: ChipsSetProps) => {
  const [selectedChips, setSelectedChips] = useState<string[] | undefined>(defaultValues || [])
  const isAlternativeColor = className?.split(' ').includes('alternative-color') || false

  useEffect(() => {
    setSelectedChips(defaultValues || [])
  }, [defaultValues])

  const onSelect = (option: Option) => {
    if (selectedChips?.some((chipValue) => chipValue === option.value)) {
      if (!canSelectMultiple) {
        return
      }
      const newVal = selectedChips?.filter((chipValue) => chipValue !== option.value)
      setSelectedChips(newVal)
      onChange &&
        onChange(
          {
            option,
            action: 'REMOVE',
          },
          options.filter((opt) => newVal.some((selectedVal) => selectedVal === opt.value))
        )
    } else {
      let newVal: string[] = []
      if (canSelectMultiple) {
        newVal = [...(selectedChips || []), option.value]
      } else {
        newVal = [option.value]
      }

      setSelectedChips(newVal)
      onChange &&
        onChange(
          {
            option,
            action: 'ADD',
          },
          options.filter((opt) => newVal.some((selectedVal) => selectedVal === opt.value))
        )
    }
  }

  return (
    <div className={clsx('my-1.5 flex flex-wrap gap-3', className)}>
      {options.map((option) => {
        return (
          <Chip
            key={option.value}
            option={option}
            onSelect={onSelect}
            onRemove={onRemove}
            isAlternativeColor={isAlternativeColor}
            active={selectedChips?.some((chipValue) => chipValue === option.value) || false}
          />
        )
      })}
    </div>
  )
}
