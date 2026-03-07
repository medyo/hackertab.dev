import React from 'react'
import { ClickableItem } from '../ClickableItem'

type CardLinkProps = {
  link: string
  children: React.ReactNode
  className?: string
  appendRef?: boolean
  analyticsAttributes: {
    [key: string]: string | number | undefined
  }
}
export const CardLink = ({
  link,
  children,
  className = '',
  appendRef = false,
  analyticsAttributes,
}: CardLinkProps) => {
  return (
    <ClickableItem
      link={link}
      className={
        'm-0 flex flex-row p-0 text-base text-text-primary no-underline' +
        (className ? ` ${className}` : '')
      }
      analyticsAttributes={analyticsAttributes}
      appendRef={appendRef}>
      {children}
    </ClickableItem>
  )
}
