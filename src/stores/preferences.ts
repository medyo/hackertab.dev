import { AI_PROMPT_ENGINES } from 'src/config/SearchEngines'
import { Tag } from 'src/features/remoteConfig'
import localStateStore from 'src/utils/LocalStateStorage'
import { capitalize } from 'src/utils/String'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  CardSettingsType,
  DNDDuration,
  Layout,
  ListingMode,
  SearchEngineType,
  SelectedCard,
  SupportedCardType,
  Theme,
} from '../types'

export type UserPreferencesState = {
  userSelectedTags: Tag[]
  activeUserTag: string | null
  layout: Layout
  theme: Theme
  openLinksNewTab: boolean
  onboardingCompleted: boolean
  onboardingResult?: {
    title: string
    sources: string[]
    tags: string[]
  } | null
  occupation: string | null
  listingMode: ListingMode
  promptEngine: string
  promptEngines: SearchEngineType[]
  maxVisibleCards: number
  cards: SelectedCard[]
  cardsSettings: Record<string, CardSettingsType>
  firstSeenDate: number
  userCustomCards: SupportedCardType[]
  DNDDuration: DNDDuration
  showReadPosts: boolean
  appendRefToLinks: boolean
}

type UserPreferencesStoreActions = {
  setLayout: (layout: Layout) => void
  setTheme: (theme: Theme) => void
  setPromptEngine: (engine: string) => void
  setOpenLinksNewTab: (openLinksNewTab: boolean) => void
  setListingMode: (listingMode: ListingMode) => void
  setCards: (selectedCards: SelectedCard[]) => void
  removeCard: (cardName: string) => void
  setTags: (selectedTags: Tag[]) => void
  setActiveUserTag: (tag: string | null) => void
  followTag: (tag: Tag) => void
  unfollowTag: (tag: Tag) => void
  setMaxVisibleCards: (maxVisibleCards: number) => void
  setCardSettings: (card: string, settings: CardSettingsType) => void
  clearCardSettingsLanguages: () => void
  setOccupation: (occupation: string | null) => void
  markOnboardingAsCompleted: () => void
  setUserCustomCards: (cards: SupportedCardType[]) => void
  updateCardOrder: (prevIndex: number, newIndex: number) => void
  setDNDDuration: (value: DNDDuration) => void
  isDNDModeActive: () => boolean
  addSearchEngine: (searchEngine: SearchEngineType) => void
  removeSearchEngine: (searchEngineUrl: string) => void
  setShowReadPosts: (value: boolean) => void
  setAppendRefToLinks: (value: boolean) => void
}

export const useUserPreferences = create(
  persist<UserPreferencesState & UserPreferencesStoreActions>(
    (set, get) => ({
      userSelectedTags: [
        {
          value: 'javascript',
          label: 'Javascript',
        },
      ],
      occupation: null,
      activeUserTag: null,
      layout: 'cards',
      cardsSettings: {},
      maxVisibleCards: 4,
      theme: 'dark',
      onboardingCompleted: false,
      promptEngine: 'chatgpt',
      promptEngines: [],
      listingMode: 'normal',
      openLinksNewTab: true,
      firstSeenDate: Date.now(),
      cards: [
        { id: 0, name: 'github', type: 'supported' },
        { id: 1, name: 'hackernews', type: 'supported' },
        { id: 2, name: 'ai', type: 'supported' },
        { id: 3, name: 'producthunt', type: 'supported' },
      ],
      userCustomCards: [],
      DNDDuration: 'never',
      showReadPosts: true,
      appendRefToLinks: true,
      setLayout: (layout) => set({ layout }),
      setPromptEngine: (promptEngine: string) => set({ promptEngine }),
      setListingMode: (listingMode: ListingMode) => set({ listingMode }),
      setTheme: (theme: Theme) => set({ theme }),
      setOpenLinksNewTab: (openLinksNewTab: boolean) => set({ openLinksNewTab }),
      setCards: (selectedCards: SelectedCard[]) =>
        set((state) => {
          const activeUserTag = state.activeUserTag
          return {
            cards: selectedCards,
            cardsSettings: activeUserTag
              ? {
                  ...state.cardsSettings,
                  ...Object.fromEntries(
                    selectedCards
                      .filter((card) => !state.cards.some((current) => current.name === card.name))
                      .map((card) => [
                        card.name,
                        { ...state.cardsSettings[card.name], language: activeUserTag },
                      ])
                  ),
                }
              : state.cardsSettings,
          }
        }),
      setTags: (selectedTags: Tag[]) => set({ userSelectedTags: selectedTags }),
      setActiveUserTag: (tag) =>
        set((state) => ({
          activeUserTag: tag,
          cardsSettings: tag
            ? {
                ...state.cardsSettings,
                ...Object.fromEntries(
                  state.cards.map((card) => [
                    card.name,
                    { ...state.cardsSettings[card.name], language: tag },
                  ])
                ),
              }
            : Object.fromEntries(
                Object.entries(state.cardsSettings).map(([card, settings]) => [
                  card,
                  { ...settings, language: undefined },
                ])
              ),
        })),
      setMaxVisibleCards: (maxVisibleCards: number) => set({ maxVisibleCards }),
      setCardSettings: (card: string, settings: CardSettingsType) =>
        set((state) => ({
          cardsSettings: {
            ...state.cardsSettings,
            [card]: { ...state.cardsSettings[card], ...settings },
          },
        })),
      clearCardSettingsLanguages: () =>
        set((state) => ({
          cardsSettings: Object.fromEntries(
            Object.entries(state.cardsSettings).map(([card, settings]) => [
              card,
              { ...settings, language: undefined },
            ])
          ),
        })),
      markOnboardingAsCompleted: () =>
        set(() => ({
          onboardingCompleted: true,
        })),
      setOccupation: (occupation: string | null) =>
        set(() => ({
          occupation: occupation,
        })),
      setUserCustomCards: (cards: SupportedCardType[]) => set({ userCustomCards: cards }),
      updateCardOrder: (prevIndex: number, newIndex: number) =>
        set((state) => {
          if (
            prevIndex < 0 ||
            newIndex < 0 ||
            prevIndex >= state.cards.length ||
            newIndex >= state.cards.length
          ) {
            return state
          }

          const updated = [...state.cards]
          const [movedItem] = updated.splice(prevIndex, 1)
          updated.splice(newIndex, 0, movedItem)

          const newState = updated.map((card, index) => {
            return {
              ...card,
              id: index,
            }
          })

          return { cards: newState }
        }),
      setDNDDuration: (value: DNDDuration) => set({ DNDDuration: value }),
      isDNDModeActive: () => {
        const duration = get().DNDDuration
        if (duration === 'always') {
          return true
        } else if (typeof duration === 'object') {
          const dndValue = duration as {
            value: number
            countdown: number
          }
          return Boolean(dndValue.value && dndValue.countdown - new Date().getTime() > 0)
        } else {
          return false
        }
      },
      addSearchEngine: (engine: SearchEngineType) =>
        set((state) => {
          return { promptEngines: [...state.promptEngines, engine] }
        }),
      removeSearchEngine: (engine: string) =>
        set((state) => {
          const removedEngine = state.promptEngines.find(
            (searchEngine) => searchEngine.url === engine
          )
          const promptEngines = state.promptEngines.filter(
            (searchEngine) => searchEngine.url !== engine
          )
          return {
            promptEngines,
            promptEngine:
              removedEngine?.label.toLowerCase() === state.promptEngine.toLowerCase()
                ? AI_PROMPT_ENGINES[0].label
                : state.promptEngine,
          }
        }),
      setShowReadPosts: (value) => set({ showReadPosts: value }),
      setAppendRefToLinks: (value) => set({ appendRefToLinks: value }),
      removeCard: (cardName: string) =>
        set((state) => {
          return {
            cards: state.cards
              .filter((card) => card.name !== cardName)
              .map((card, index) => ({ ...card, id: index })),
          }
        }),
      followTag: (tag: Tag) =>
        set((state) => {
          const exists = state.userSelectedTags.find((t) => t.value === tag.value)
          if (exists) {
            return state
          }
          return {
            userSelectedTags: [...state.userSelectedTags, tag],
          }
        }),
      unfollowTag: (tag: Tag) =>
        set((state) => {
          return {
            userSelectedTags: state.userSelectedTags.filter((t) => t.value !== tag.value),
          }
        }),
    }),
    {
      name: 'preferences_storage',
      version: 1,
      storage: createJSONStorage(() => localStateStore),
      migrate: (persistedState, version) => {
        const state = persistedState as unknown as UserPreferencesState &
          UserPreferencesStoreActions

        if (version === 0) {
          const previousTags = Array.isArray(state.userSelectedTags)
            ? (state.userSelectedTags as unknown[]).filter(
                (tag): tag is string => typeof tag === 'string'
              )
            : []

          const MAP_OLD_TAGS: Record<string, string> = {
            'artificial-intelligence': 'artificial intelligence',
            'machine-learning': 'machine learning',
            cpp: 'c++',
            csharp: 'c#',
            'data-science': 'data science',
            'objective-c': 'objectivec',
          }

          const newTags = previousTags
            .map((tag) => {
              if (MAP_OLD_TAGS[tag]) {
                return MAP_OLD_TAGS[tag]
              }
              return tag
            })
            .map((tag) => {
              return {
                label: capitalize(tag),
                value: tag,
              }
            })

          return {
            ...state,
            onboardingCompleted: true,
            userSelectedTags: newTags,
            occupation: state.onboardingResult?.title || '',
          }
        }
        return state
      },
    }
  )
)
