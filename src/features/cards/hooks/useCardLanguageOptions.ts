import { useMemo } from 'react'
import { useUserPreferences } from 'src/stores/preferences'
import { MY_LANGUAGES_OPTION } from '../config'

export const useCardLanguageOptions = (globalTag?: { label: string; value: string }) => {
  const userSelectedTags = useUserPreferences((state) => state.userSelectedTags)

  return useMemo(
    () =>
      [...userSelectedTags]
        .sort((a, b) => a.label.localeCompare(b.label))
        .concat(globalTag ? [globalTag] : [])
        .concat(MY_LANGUAGES_OPTION),
    [userSelectedTags, globalTag]
  )
}
