import { HiSparkles } from 'react-icons/hi'
import { AI_PROMPT_ENGINES } from 'src/config/SearchEngines'
import { useUserPreferences } from 'src/stores/preferences'
import { SearchEngineBar } from '../SearchBar/SearchEngineBar'

export const SearchBarWithLogo = () => {
  const { promptEngine, promptEngines } = useUserPreferences()
  const mergedSearchEngines = [...AI_PROMPT_ENGINES, ...promptEngines]
  const userSearchEngine =
    mergedSearchEngines.find(
      (srchEngn) => srchEngn.label.toLocaleLowerCase() === promptEngine.toLocaleLowerCase()
    ) || mergedSearchEngines[0]

  return (
    <div className="flex grow flex-col items-center content-center gap-6">
      {userSearchEngine.default === false ? (
        <div className="mx-auto h-32 w-72 text-center">
          <HiSparkles className="h-full w-full" />
        </div>
      ) : (
        <img
          className={'mx-auto h-32 w-72 text-center ' + userSearchEngine.className}
          src={`/searchengine_logos/${userSearchEngine.label.toLowerCase()}_logo.svg`}
        />
      )}

      <SearchEngineBar />
    </div>
  )
}
