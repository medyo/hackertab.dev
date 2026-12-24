import { useCallback, useEffect, useMemo } from 'react'
import { trackAdvView } from 'src/lib/analytics'
import { useAdStore } from '../stores/AdStore'
import { useClosedCampaignStore } from '../stores/ClosedCampaignStore'
import { matchingPrompts } from '../utils/prompts'
import { useAdUserAttributes } from './useAdUserAttributes'

export const usePrompt = (ready: boolean) => {
  const { ads } = useAdStore()
  const userAttributes = useAdUserAttributes()
  const { closedCampaignIds, closeCampaign } = useClosedCampaignStore()

  const prompt = useMemo(
    () =>
      ready
        ? matchingPrompts(ads, userAttributes).find(
            (item) => !closedCampaignIds.includes(item.id)
          ) || null
        : null,
    [ads, userAttributes, ready, closedCampaignIds]
  )
  const promptId = prompt?.id

  useEffect(() => {
    if (promptId) trackAdvView(promptId, { source: 'prompt' })
  }, [promptId])

  const dismissPrompt = useCallback(() => {
    if (prompt) closeCampaign(prompt.id)
  }, [prompt, closeCampaign])

  return { prompt, dismissPrompt }
}
