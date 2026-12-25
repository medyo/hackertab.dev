import { usePrompt } from 'src/features/adv/hooks/usePrompt'
import { useAuth } from 'src/features/auth'
import { trackAdvOpen } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { PromptContent } from './PromptContent'

export const PromptRenderer = () => {
  const { isAuthModalOpen } = useAuth()
  const { onboardingCompleted, isDNDModeActive } = useUserPreferences()
  const ready = onboardingCompleted && !isDNDModeActive() && !isAuthModalOpen
  const { prompt, dismissPrompt } = usePrompt(ready)

  if (!prompt) return null

  return (
    <PromptContent
      prompt={prompt}
      onClose={dismissPrompt}
      onCtaClick={() => trackAdvOpen(prompt.id, { source: 'prompt' })}
    />
  )
}
