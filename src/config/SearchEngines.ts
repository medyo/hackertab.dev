import { SearchEngineType } from 'src/types'

export const AI_PROMPT_ENGINES: SearchEngineType[] = [
  {
    label: 'Chatgpt',
    url: 'https://chatgpt.com/?q=',
  },
  {
    label: 'Claude',
    url: 'https://claude.ai/new?q=',
  },
  {
    label: 'Mistral',
    url: 'https://chat.mistral.ai/chat?q=',
  },
  {
    label: 'Perplexity',
    url: 'https://www.perplexity.ai/search?q=',
  },
  {
    label: 'Grok',
    url: 'https://grok.com/?q=',
    requiresLightLogoBackground: true,
  },
]
