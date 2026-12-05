import { memo, useMemo } from 'react'
import { MY_LANGUAGES_OPTION } from '../config'
import { CardLanguagePill } from './CardLanguagePill'

type HeaderTitleProps = {
  label: string
  source: string
  fallbackTag: {
    label: string
    value: string
  }
  selectedTag: {
    label: string
    value: string
  }
  children?: React.ReactNode
}
const CardHeader = ({ label, source, fallbackTag, selectedTag, children }: HeaderTitleProps) => {
  const highlightLabel = useMemo(() => {
    if (!selectedTag || selectedTag.value === fallbackTag.value) return null
    if (selectedTag.value === MY_LANGUAGES_OPTION.value) return MY_LANGUAGES_OPTION.label
    return selectedTag.label
  }, [selectedTag, fallbackTag])

  if (children) {
    return <>{children}</>
  }

  return (
    <>
      {label}
      {highlightLabel && (
        <CardLanguagePill source={source} fallbackTag={fallbackTag} selectedTag={selectedTag} />
      )}
    </>
  )
}

export const MemoizedCardHeader = memo(CardHeader)
