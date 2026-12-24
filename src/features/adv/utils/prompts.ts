import jsonPath from 'jsonpath'
import type { Ad, PromptAd } from '../types'

export const matchingPrompts = (ads: Ad[], attrs: Record<string, unknown>): PromptAd[] =>
  ads.filter((ad): ad is PromptAd => {
    if (ad.type !== 'prompt' || !ad.enabled ||
      typeof ad.htmlContent !== 'string' || !ad.htmlContent.trim()) return false
    try {
      return !ad.condition || jsonPath.query([attrs], ad.condition).length > 0
    } catch {
      return false
    }
  }).sort((a, b) => (b.priority || 0) - (a.priority || 0))
