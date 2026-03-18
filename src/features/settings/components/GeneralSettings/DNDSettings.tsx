import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Select, { SingleValue } from 'react-select'
import { Button } from 'src/components/Elements'
import { trackDNDEnable } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { diffBetweenTwoDatesInMinutes } from 'src/utils/DateUtils'
import { SettingsField, SettingsFormRow, SettingsHint } from '../ui'

type DndOption = {
  value: number | 'always'
  label: string
}

const DNDDurations: DndOption[] = [
  { value: 15, label: 'For 15 minutes' },
  { value: 30, label: 'For 30 minutes' },
  { value: 60, label: 'For 1 hour' },
  { value: 'always', label: 'Until you turn it off' },
]

const selectStyles = {
  control: (base: any) => ({
    ...base,
    backgroundColor: 'var(--card-background-color)',
    borderColor: 'var(--tag-border-color)',
  }),
  indicatorSeparator: (base: any) => ({
    ...base,
    backgroundColor: 'var(--tag-secondary-color)',
  }),
  dropdownIndicator: (base: any) => ({
    ...base,
    color: 'var(--tag-secondary-color)',
  }),
  menu: (base: any) => ({
    ...base,
    backgroundColor: 'var(--card-background-color)',
  }),
  option: (base: any, state: any) => ({
    ...base,
    backgroundColor: state.isFocused
      ? 'var(--tag-background-color)'
      : 'var(--card-background-color)',
    color: state.isFocused ? 'var(--tag-text-color)' : 'var(--tag-input-background)',
  }),
  singleValue: (base: any) => ({
    ...base,
    color: 'var(--primary-text-color)',
  }),
  multiValue: (base: any) => ({
    ...base,
    backgroundColor: 'var(--tag-background-color)',
    borderColor: 'var(--tag-background-color)',
    borderRadius: 20,
  }),
  multiValueLabel: (base: any) => ({
    ...base,
    color: 'var(--tag-text-color)',
  }),
  multiValueRemove: (base: any) => ({
    ...base,
    borderRadius: 20,
    color: 'var(--tag-secondary-color)',
  }),
}

export const DNDSettings = () => {
  const [selectedDNDDuration, setSelectedDNDDuration] = useState<DndOption['value']>()
  const navigate = useNavigate()
  const { DNDDuration, setDNDDuration } = useUserPreferences()

  const onApplyClicked = () => {
    if (!selectedDNDDuration) {
      return
    }

    if (typeof selectedDNDDuration === 'string') {
      setDNDDuration(selectedDNDDuration)
    } else {
      const value = selectedDNDDuration as number
      const futureDate = new Date()
      futureDate.setMinutes(futureDate.getMinutes() + value)
      setDNDDuration({
        value: selectedDNDDuration,
        countdown: futureDate.getTime(),
      })
    }

    trackDNDEnable(selectedDNDDuration)
    navigate('/')
  }

  const onPeriodSelect = (selectedOption: SingleValue<DndOption>) => {
    if (!selectedOption) {
      return
    }

    setSelectedDNDDuration(selectedOption.value)
  }

  const getDefaultValue = (): DndOption | undefined => {
    if (typeof DNDDuration === 'string') {
      return DNDDurations.find((e) => e.value === DNDDuration)
    } else if (typeof DNDDuration === 'object') {
      const DNDDurationObject = DNDDuration as {
        value: number
        countdown: number
      }
      return DNDDurations.find((e) => e.value === DNDDurationObject.value)
    }
  }

  const timeoutLabel = (): string | undefined => {
    if (typeof DNDDuration === 'object') {
      const DNDDurationObject = DNDDuration as {
        value: number
        countdown: number
      }
      const futureDate = new Date(DNDDurationObject.countdown)
      const now = new Date()
      return `DND will turn off in ${diffBetweenTwoDatesInMinutes(
        futureDate.getTime(),
        now.getTime()
      )} Minutes`
    }

    return undefined
  }
  return (
    <SettingsField title="Do not disturb">
      <SettingsHint className="mt-0 mb-3">Pause Hackertab for a period of time</SettingsHint>
      <SettingsFormRow>
        <div style={{ flex: 1 }}>
          <Select
            options={DNDDurations}
            placeholder="For x minutes"
            isMulti={false}
            isClearable={false}
            isSearchable={false}
            defaultValue={getDefaultValue()}
            styles={selectStyles}
            onChange={onPeriodSelect}
          />
        </div>

        <Button size="small" onClick={onApplyClicked}>
          Apply
        </Button>
      </SettingsFormRow>
      {timeoutLabel() && (
        <SettingsHint>
          <p>{timeoutLabel()}</p>
        </SettingsHint>
      )}
    </SettingsField>
  )
}
