export type MarketingConfig = {
  enabled: boolean
  campaigns_interval: number
  version: number
  campaigns: Campaign[]
}

export type Campaign = {
  id: string
  name: string
  /** Sanitized runtime HTML. Use inline styles; only `close` and `cta` classes have app behavior. */
  htmlContent: string
  condition: string
  enabled: boolean
  userAtttributes?: UserAttribute
  priority?: number
}

type UserAttribute = {
  [key: string]: string | number | string[]
}
