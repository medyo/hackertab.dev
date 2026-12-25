import DOMPurify from 'dompurify'
import { useEffect, useMemo } from 'react'
import { getSafeHttpUrl } from 'src/utils/UrlUtils'
import type { PromptAd } from '../types'

type PromptContentProps = {
  prompt: PromptAd
  onClose: () => void
  onCtaClick?: (event: React.MouseEvent<HTMLElement>) => void
}

export const PromptContent = ({ prompt, onClose, onCtaClick }: PromptContentProps) => {
  const onPromptClick = (event: React.MouseEvent<HTMLElement>) => {
    if (!(event.target instanceof Element)) return
    const close = event.target.closest('.close')
    const cta = event.target.closest('a.cta')
    if (close && event.currentTarget.contains(close)) {
      onClose()
    } else if (
      cta &&
      event.currentTarget.contains(cta) &&
      getSafeHttpUrl(cta.getAttribute('href'))
    ) {
      onCtaClick?.(event)
      onClose()
    }
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const html = useMemo(() => {
    const fragment = DOMPurify.sanitize(prompt.htmlContent, {
      ADD_ATTR: ['target'],
      FORBID_TAGS: ['style'],
      RETURN_DOM_FRAGMENT: true,
    })
    if (!fragment) return ''
    fragment.querySelectorAll('a').forEach((link) => {
      const safe = getSafeHttpUrl(link.getAttribute('href'))
      if (safe) link.setAttribute('href', safe)
      else link.removeAttribute('href')
      link.setAttribute('rel', 'noopener noreferrer')
    })
    const container = document.createElement('div')
    container.append(fragment)
    return container.innerHTML
  }, [prompt.htmlContent])

  return (
    <div
      className="ht-prompt"
      data-prompt-id={prompt.id}
      onClick={onPromptClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
