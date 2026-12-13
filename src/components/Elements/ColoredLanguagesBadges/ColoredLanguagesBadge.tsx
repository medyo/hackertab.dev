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
  language.toLowerCase().trim().replace(/\+\+/g, 'plusplus').replace(/\s+/g, '-')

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
    <span className="inline-flex min-w-0 items-center whitespace-nowrap text-xs capitalize text-text-secondary">
      <span
        className="mr-1 inline-block size-2 shrink-0 rounded-full"
        style={{ backgroundColor: getLanguageDotColor(language) }}
      />
      {language}
    </span>
  )
}
export const ColoredLanguagesBadge = ({ languages }: { languages: string[] }) => {
  const tags = (languages || []).filter(Boolean)

  if (!tags.length) return null
  const remaining = tags.length - 3
  const renderTag = (language: string, index: number, hidden = false) => (
    <span
      key={`${language}-${index}`}
      className={`${
        hidden ? 'hidden group-open/tags:inline-flex' : 'inline-flex'
      } min-w-0 max-w-full [&>span]:whitespace-normal [&>span]:[overflow-wrap:anywhere]`}>
      <ColoredLanguageItem language={language} />
    </span>
  )

  return (
    <div className="tag-list flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-4">
      {tags.slice(0, 3).map((language, index) => renderTag(language, index))}
      {remaining > 0 && (
        <details
          key={JSON.stringify(tags)}
          className="group/tags contents [&::details-content]:contents">
          <summary
            aria-label={`Show or hide ${remaining} more ${remaining === 1 ? 'tag' : 'tags'}`}
            className="order-1 inline-flex cursor-pointer list-none rounded text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 group-open/tags:order-2 [&::-webkit-details-marker]:hidden">
            <span className="group-open/tags:hidden">+{remaining}</span>
            <span className="hidden group-open/tags:inline">Show less</span>
          </summary>
          {tags.slice(3).map((language, index) => renderTag(language, index, true))}
        </details>
      )}
    </div>
  )
}
