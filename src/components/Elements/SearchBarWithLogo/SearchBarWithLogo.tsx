import clsx from 'clsx'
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
    <div className="flex w-full grow flex-col items-center content-center gap-6">
      {userSearchEngine.default === false ? (
        <div className="mx-auto size-32 text-center">
          <HiSparkles className="h-full w-full" />
        </div>
      ) : (
        <img
          className={clsx(
            'mx-auto size-32 object-contain text-center',
            userSearchEngine.requiresLightLogoBackground && 'rounded-full bg-white p-4'
          )}
          src={`/searchengine_logos/${userSearchEngine.label.toLowerCase()}_logo.svg`}
          alt={`${userSearchEngine.label} logo`}
        />
      )}

      <SearchEngineBar className="md:w-full md:flex-none" />
    </div>
  )
}
