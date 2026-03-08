import { RiSparkling2Fill } from 'react-icons/ri'
import { TfiLayoutColumn4Alt } from 'react-icons/tfi'
import Select, {
  GroupBase,
  OptionProps,
  SingleValue,
  SingleValueProps,
  components,
} from 'react-select'
import { identifyDisplayLayout, trackDisplayTypeChange } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Layout } from 'src/types'
import { SettingsField, SettingsFormRow, SettingsOptionLabel } from '../ui'

type LayoutOption = {
  label: string
  value: Layout
  icon: React.ReactNode
}

const Layouts: LayoutOption[] = [
  { value: 'grid', label: 'AI Feed (Beta)', icon: <RiSparkling2Fill color="#F1D247" /> },
  { value: 'cards', label: 'Cards', icon: <TfiLayoutColumn4Alt /> },
]

const IconOption = (props: OptionProps<LayoutOption, false, GroupBase<LayoutOption>>) => (
  <components.Option {...props}>
    <SettingsOptionLabel icon={props.data.icon} label={props.data.label} />
  </components.Option>
)

const SingleIconOption = (
  props: SingleValueProps<LayoutOption, false, GroupBase<LayoutOption>>
) => (
  <components.SingleValue {...props}>
    <SettingsOptionLabel icon={props.data.icon} label={props.data.label} />
  </components.SingleValue>
)

export const LayoutSettings = () => {
  const { layout, setLayout } = useUserPreferences()

  const onPeriodSelect = (selectedOption: SingleValue<LayoutOption>) => {
    if (!selectedOption) {
      return
    }

    setLayout(selectedOption.value)
    identifyDisplayLayout(selectedOption.value)
    trackDisplayTypeChange(selectedOption.value)
  }

  const getDefaultValue = (): LayoutOption | undefined => {
    return Layouts.find((e) => e.value === layout)
  }

  return (
    <SettingsField title="Layout Style">
      <SettingsFormRow>
        <div style={{ flex: 1 }}>
          <Select
            options={Layouts}
            components={{ Option: IconOption, SingleValue: SingleIconOption }}
            isMulti={false}
            isClearable={false}
            isSearchable={false}
            defaultValue={getDefaultValue()}
            classNamePrefix={'hackertab'}
            onChange={onPeriodSelect}
          />
        </div>
      </SettingsFormRow>
    </SettingsField>
  )
}
