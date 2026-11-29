import { clsx } from 'clsx'
import React, { useEffect, useRef } from 'react'
import { twMerge } from 'tailwind-merge'

type SearchBarProps = {
  className?: string
  iconStart?: React.ReactNode
  placeholder: string
  inputClassName?: string
  withShadow?: boolean
  onSubmit?: (keyword: string) => void
  onChange?: (keyword: string) => void
}
export const SearchBar = ({
  className,
  iconStart,
  placeholder,
  onChange,
  onSubmit,
  inputClassName,
  withShadow = true,
}: SearchBarProps) => {
  const keywordsInputRef = useRef<HTMLInputElement | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const target = e.target as typeof e.target & {
      keyword: { value: string }
    }

    onSubmit?.(target.keyword.value)
  }

  useEffect(() => {
    keywordsInputRef.current?.focus()
  }, [])

  return (
    <form
      className={twMerge(
        'relative order-3 flex w-full items-center transition-[opacity,transform,visibility] duration-300 md:order-none md:mx-auto md:w-auto md:flex-1',
        className
      )}
      onSubmit={handleSubmit}>
      {iconStart}
      <input
        ref={keywordsInputRef}
        type="text"
        name="keyword"
        onChange={(e) => onChange?.(e.target.value)}
        className={clsx(
          'h-10 w-full rounded-full border border-card-border bg-card-header-bg pl-12 pr-8 text-text-primary outline-none placeholder:text-sm placeholder:text-text-primary/50',
          withShadow && 'search-input-shadow',
          inputClassName
        )}
        placeholder={placeholder}
      />
    </form>
  )
}
