import { useMemo } from 'react'
import { FaGlobe } from 'react-icons/fa'
import { TiPlus } from 'react-icons/ti'
import { Link } from 'react-router-dom'
import { useUserPreferences } from 'src/stores/preferences'
import { useUiStore } from 'src/stores/ui'
import { twMerge } from 'tailwind-merge'
import { useShallow } from 'zustand/shallow'

export const UserTags = () => {
  const { userSelectedTags, activeUserTag, setActiveUserTag } = useUserPreferences(
    useShallow((state) => ({
      userSelectedTags: state.userSelectedTags,
      activeUserTag: state.activeUserTag,
      setActiveUserTag: state.setActiveUserTag,
    }))
  )
  const dndOverlayVisible = useUiStore((state) => state.dndOverlayVisible)

  const selectedTag = userSelectedTags.some((tag) => tag.value === activeUserTag)
    ? activeUserTag
    : 'all'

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
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-tag-outline px-2 py-0.5 font-medium leading-none transition-colors'

  return (
    <div
      className={twMerge(
        'order-4 hidden w-full flex-wrap gap-2 transition-all duration-300 ease-out md:order-none md:flex',
        dndOverlayVisible && 'invisible translate-y-[5px] opacity-0'
      )}
    >
      {tagsList.map((tag) => (
        <button
          key={tag.value}
          className={twMerge(
            tagClasses,
            selectedTag === tag.value
              ? 'bg-chip-active-bg text-chip-active-fg'
              : 'bg-tag-bg text-tag-fg hover:bg-chip-active-bg hover:text-chip-active-fg'
          )}
          aria-pressed={selectedTag === tag.value}
          onClick={() => setActiveUserTag(tag.value === 'all' ? null : tag.value)}
        >
          {tag.icon} {tag.label}
        </button>
      ))}
      <Link
        to="/settings/topics"
        className={twMerge(
          tagClasses,
          'bg-tag-bg text-tag-fg hover:bg-chip-active-bg hover:text-chip-active-fg'
        )}
        aria-label="Open settings"
      >
        <TiPlus className="text-white" />
      </Link>
    </div>
  )
}
