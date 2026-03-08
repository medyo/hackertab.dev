import clsx from 'clsx'
import { AiFillMobile, AiFillSecurityScan } from 'react-icons/ai'
import { BsArrowRight, BsFillGearFill } from 'react-icons/bs'
import { FaDatabase, FaPaintBrush, FaRobot, FaServer } from 'react-icons/fa'
import { RiDeviceFill } from 'react-icons/ri'
import { TbDots } from 'react-icons/tb'
import { Tag, useRemoteConfigStore } from 'src/features/remoteConfig'
import { useUserPreferences } from 'src/stores/preferences'
import { Occupation } from '../../types'

const OCCUPATIONS: Occupation[] = [
  {
    title: 'Front-End Engineer',
    value: 'frontend',
    icon: FaPaintBrush,
    sources: ['devto', 'github', 'medium', 'hashnode'],
    tags: ['frontend', 'javascript', 'typescript', 'css', 'react', 'vue.js', 'angularjs'],
  },
  {
    title: 'Back-End Engineer',
    value: 'backend',
    icon: BsFillGearFill,
    sources: ['devto', 'github', 'medium', 'hashnode'],
    tags: ['backend', 'go', 'php', 'ruby', 'rust', 'r'],
  },
  {
    title: 'Full Stack Engineer',
    icon: RiDeviceFill,
    value: 'fullstack',
    sources: ['devto', 'github', 'medium', 'hashnode'],
    tags: ['webdev', 'javascript', 'typescript', 'php', 'devops'],
  },
  {
    title: 'Mobile',
    value: 'mobile',
    icon: AiFillMobile,
    sources: ['reddit', 'github', 'medium', 'hashnode'],
    tags: [
      'mobile',
      'android',
      'kotlin',
      'java',
      'ios',
      'swift',
      'objectivec',
      'react native',
      'flutter',
    ],
  },
  {
    title: 'Devops Engineer',
    value: 'devops',
    icon: FaServer,
    sources: ['hackernoon', 'github', 'reddit', 'hackernews'],
    tags: ['devops', 'kubernetes', 'docker', 'bash'],
  },
  {
    title: 'Data Engineer',
    value: 'data',
    icon: FaDatabase,
    sources: ['hackernoon', 'github', 'reddit', 'devto'],
    tags: ['data science', 'python', 'artificial intelligence', 'machine learning'],
  },
  {
    title: 'Security Engineer',
    value: 'security',
    icon: AiFillSecurityScan,
    sources: ['hackernoon', 'github', 'reddit', 'devto'],
    tags: ['security', 'cpp', 'bash', 'python'],
  },
  {
    title: 'ML Engineer',
    value: 'ai',
    icon: FaRobot,
    sources: ['github', 'hackernoon', 'hackernews', 'devto'],
    tags: ['artificial intelligence', 'machine learning', 'python'],
  },
  {
    title: 'Other',
    value: 'other',
    icon: TbDots,
    sources: ['hackernews', 'github', 'producthunt', 'devto'],
    tags: ['webdev', 'mobile'],
  },
]

export const HelloTab = () => {
  const {
    markOnboardingAsCompleted,
    setCardSettings,
    setCards,
    setTags,
    setOccupation,
    occupation,
  } = useUserPreferences()

  const { tags } = useRemoteConfigStore()

  const onStartClicked = () => {
    const selectedOccupation = OCCUPATIONS.find((occ) => occ.title === occupation)
    if (selectedOccupation) {
      setOccupation(selectedOccupation.value)
      setCards(
        selectedOccupation.sources.map((source, index) => ({
          id: index,
          name: source,
          type: 'supported',
        }))
      )
      const userTags = selectedOccupation.tags
        .map((tag) => {
          return tags.find((t) => t.value === tag)
        })
        .filter(Boolean) as Array<Tag>

      setTags(userTags)
      for (const source of selectedOccupation.sources) {
        setCardSettings(source, {
          language: selectedOccupation.tags[0],
          sortBy: 'published_at',
        })
      }
    }

    markOnboardingAsCompleted()
  }

  return (
    <div>
      <div className="flex flex-col justify-center gap-2.5 pb-11 pt-8">
        <h1 className="text-center font-bold text-[var(--tab-title-color)]">
          👋 Let’s set up your Hackertab
        </h1>
        <p className="text-center text-lg text-[var(--tab-description-color)]">
          Select your developer role 👨🏻‍💻 to personalize your Hackertab.
        </p>
      </div>
      <div className="mx-[72px] grid auto-rows-[minmax(110px,auto)] grid-cols-3 justify-center gap-[18px]">
        {OCCUPATIONS.map((occ) => {
          return (
            <button
              key={occ.title}
              onClick={() => setOccupation(occ.title)}
              className={clsx(
                'flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-card-border bg-transparent px-3 text-chip-fg hover:border-tabs-active hover:brightness-95',
                occupation === occ.title &&
                  '!border-chip-active-bg !bg-chip-active-bg !text-chip-active-fg'
              )}>
              <span>
                <occ.icon
                  className={clsx(
                    'h-6 w-6 text-inherit'
                  )}
                />
              </span>
              <h3 className={clsx('text-center text-sm text-inherit')}>
                {occ.title}
              </h3>
            </button>
          )
        })}
      </div>
      <div className="mt-8 flex flex-row items-center justify-center gap-3">
        {occupation && (
          <button
            className="flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[var(--tab-positive-button-background)] px-4 py-2 text-[var(--tab-positive-button-text)] hover:brightness-95"
            onClick={onStartClicked}>
            <BsArrowRight /> Start now
          </button>
        )}
      </div>
    </div>
  )
}
