import { useUserPreferences } from 'src/stores/preferences'
import { useCardLanguageOptions } from '../hooks/useCardLanguageOptions'
import { CardHeaderPill } from './CardHeaderPill'

type CardLanguagePillProps = {
  source: string
  fallbackTag: { label: string; value: string }
  selectedTag: { label: string; value: string }
}

export const CardLanguagePill = ({ source, fallbackTag, selectedTag }: CardLanguagePillProps) => {
  const options = useCardLanguageOptions(fallbackTag)
  const setCardSettings = useUserPreferences((state) => state.setCardSettings)
  const cardSettings = useUserPreferences((state) => state.cardsSettings?.[source])

  return (
    <CardHeaderPill
      label={`Change ${source} language`}
      options={options}
      value={selectedTag.value}
      onSelect={(language) => setCardSettings(source, { ...cardSettings, language })}
    >
      {selectedTag.label}
    </CardHeaderPill>
  )
}
