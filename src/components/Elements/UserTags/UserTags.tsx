import { useCallback, useMemo } from 'react'
import { FaGlobe } from 'react-icons/fa'
import { TiPlus } from 'react-icons/ti'
import { Link } from 'react-router-dom'
import { useUserPreferences } from 'src/stores/preferences'
import { useUiStore } from 'src/stores/ui'
import { useShallow } from 'zustand/shallow'

export const UserTags = () => {
  const { cards, userSelectedTags, cardsSettings, setCardSettings, clearCardSettingsLanguages } =
    useUserPreferences(
      useShallow((state) => ({
        cards: state.cards,
        userSelectedTags: state.userSelectedTags,
        cardsSettings: state.cardsSettings,
        setCardSettings: state.setCardSettings,
        clearCardSettingsLanguages: state.clearCardSettingsLanguages,
      }))
    )
  const dndOverlayVisible = useUiStore((state) => state.dndOverlayVisible)

  const onTagClicked = useCallback(
    (tagValue: string) => {
      if (tagValue === 'all') {
        clearCardSettingsLanguages()
        return
      }

      cards.forEach((card) => {
        setCardSettings(card.name, {
          ...cardsSettings[card.id],
          language: tagValue,
        })
      })
    },
    [cards, cardsSettings, setCardSettings]
  )

  const tagsList = useMemo(() => {
    const tags = userSelectedTags.map((tag) => ({
      label: tag.label,
      value: tag.value,
      icon: undefined,
    }))

    if (tags.length === 0) {
      return tags
    }

    return [
      {
        label: 'All',
        value: 'all',
        icon: <FaGlobe />,
      },
      ...tags,
    ]
  }, [userSelectedTags])

  const tagClasses =
    'inline-flex items-center justify-center cursor-pointer rounded-full border border-transparent bg-tag-bg gap-2 px-2 py-0.5 font-medium leading-none text-tag-fg hover:bg-primary-hover dark:border-tag-border'

  return (
    <div
      className={`order-4 flex w-full flex-wrap gap-2 transition-all duration-300 ease-out md:order-none ${
        dndOverlayVisible ? 'invisible translate-y-[5px] opacity-0' : ''
      }`}>
      {tagsList.map((tag, index) => (
        <button key={index} className={tagClasses} onClick={() => onTagClicked(tag.value)}>
          {tag.icon} {tag.label}
        </button>
      ))}
      <Link to="/settings/topics" className={tagClasses} aria-label="Open settings">
        <TiPlus className="text-white" />
      </Link>
    </div>
  )
}
