const LANGUAGE_DOT_COLORS: Record<string, string> = {
  python: '#3572a5',
  javascript: '#f1e05a',
  cplusplus: '#f34b7d',
  java: '#b07219',
  swift: '#ffac45',
  go: '#00add8',
  kotlin: '#f18e33',
  ruby: '#701516',
  php: '#4f5e95',
  typescript: '#2b7489',
  'objective-c': '#438eff',
  django: '#0c4b33',
  'ruby-on-rails': '#cc0000',
  android: '#30d880',
  flutter: '#67b1f1',
  dart: '#045797',
}

const languageContainsColors: Array<{ match: string; color: string }> = [
  { match: 'node', color: '#5b9853' },
  { match: 'angular', color: '#de0032' },
  { match: 'react', color: '#61dbfb' },
  { match: 'postgres', color: '#346792' },
  { match: 'mongodb', color: '#14aa52' },
  { match: 'vue', color: '#41b884' },
]

const normalizeLanguage = (language: string) =>
  language
    .toLowerCase()
    .trim()
    .replace(/\+\+/g, 'plusplus')
    .replace(/\s+/g, '-')

const getLanguageDotColor = (language: string) => {
  const normalized = normalizeLanguage(language)
  const exactMatch = LANGUAGE_DOT_COLORS[normalized]
  if (exactMatch) {
    return exactMatch
  }
  const partialMatch = languageContainsColors.find(({ match }) => normalized.includes(match))
  return partialMatch?.color || 'var(--language-dot-background-color)'
}

export const ColoredLanguageItem = ({ language }: { language: string }) => {
  return (
    <span className="mb-1 mr-4 inline-flex items-center whitespace-nowrap text-xs capitalize text-text-secondary">
      <span
        className="mr-1 inline-block size-2 rounded-full"
        style={{ backgroundColor: getLanguageDotColor(language) }}
      />
      {language}
    </span>
  )
}
export const ColoredLanguagesBadge = ({ languages }: { languages: string[] }) => {
  return (
    <>
      {languages &&
        languages.map(
          (language, index) =>
            language && <ColoredLanguageItem language={language} key={`cl-${language}-${index}`} />
        )}
    </>
  )
}
