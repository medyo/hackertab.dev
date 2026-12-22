import React from 'react'
import { ref } from 'src/config'
import { trackLinkOpen } from 'src/lib/analytics'

import { useUserPreferences } from 'src/stores/preferences'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'

type ClickableItemProps = {
  link: string
  className?: string
  children: React.ReactNode
  analyticsAttributes: {
    [key: string]: string | number | undefined
  }
  appendRef?: boolean
}
export const ClickableItem = ({
  link,
  className,
  children,
  analyticsAttributes,
  appendRef = false,
}: ClickableItemProps) => {
  const { openLinksNewTab, appendRefToLinks } = useUserPreferences()
  const safeLink = getSafeHttpUrl(link)

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()

    trackLinkOpen(analyticsAttributes)

    if (!safeLink) {
      return
    }

    let destination = safeLink
    if (appendRef && appendRefToLinks) {
      const url = new URL(safeLink)
      const [name, value] = ref.split('=')
      url.searchParams.set(name, value)
      destination = url.toString()
    }

    const target = openLinksNewTab ? '_blank' : '_self'
    window.open(destination, target, target === '_blank' ? 'noopener,noreferrer' : undefined)
  }

  return (
    <a href={safeLink || undefined} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
