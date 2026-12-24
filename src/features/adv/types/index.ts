type CommonAdFields = {
  id: string
  link: string
  sponsored_by?: string
  source?: 'house-ad' | 'external'
}

type AdStyle = {
  bg_color: string
  text_color: string
  cta_bg_color?: string
  cta_text_color?: string
}
type SmallImageAd = CommonAdFields & {
  type: 'small-img'
  title: string
  description: string
  logoUrl?: string
  imageUrl: string
  cta_text: string
  style: AdStyle
}

type LargeImageAd = CommonAdFields & {
  type: 'large-img'
  title: string
  description: string
  link: string
  imageUrl: string
}

export type StickyAd = CommonAdFields & {
  type: 'sticky-ad'
  title: string
  imageUrl: string
  condition?: string
  cta_text: string
  style: AdStyle
  dismissible?: boolean
}

export type PromptAd = {
  type: 'prompt'
  id: string
  title: string
  enabled: boolean
  condition?: string
  priority?: number
  htmlContent: string
}

export type Ad = SmallImageAd | LargeImageAd | StickyAd | PromptAd
