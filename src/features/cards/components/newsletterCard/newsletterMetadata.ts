export type NewsletterContentType = 'article' | 'tool' | 'video'

const parseWebUrl = (value?: string) => {
  try {
    const url = new URL(value || '')
    return ['https:', 'http:'].includes(url.protocol) ? url : null
  } catch {
    return null
  }
}

export const getNewsletterDigest = (issueUrl?: string) => {
  const url = parseWebUrl(issueUrl)
  if (!url) return null

  const match =
    url.pathname.match(/(?:^|\/)issue-(\d+)(?:[-/]|$)/i) ||
    url.pathname.match(/^\/newsletter\/(\d+)\/?$/)

  return {
    url: url.href,
    number: match?.[1],
  }
}

// Recognize videos, repositories, and homepages (including localized homepages).
// Other destinations display as articles.
export const getNewsletterContentType = (value: string): NewsletterContentType => {
  const url = parseWebUrl(value)
  if (!url) return 'article'

  const host = url.hostname.toLowerCase()
  const path = url.pathname.toLowerCase()
  const isHost = (...domains: string[]) =>
    domains.some((domain) => host === domain || host.endsWith(`.${domain}`))

  if (
    isHost('youtube.com', 'youtu.be', 'vimeo.com') ||
    /\/(?:videos?|watch)(?:\/|$)/.test(path) ||
    /\.(?:mp4|webm)$/.test(path)
  )
    return 'video'

  if (
    (isHost('github.com', 'gitlab.com', 'bitbucket.org') &&
      path.split('/').filter(Boolean).length >= 2) ||
    /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/?)?$/.test(path)
  )
    return 'tool'

  return 'article'
}
