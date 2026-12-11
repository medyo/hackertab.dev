import { Menu, MenuItem } from '@szhsin/react-menu'
import { flag } from 'country-emoji'
import { useMemo } from 'react'
import { IoIosPin } from 'react-icons/io'
import { LiaCalendarPlus } from 'react-icons/lia'
import { MdAccessTime } from 'react-icons/md'
import {
  CardItemWithActions,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  ColoredLanguagesBadge,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { BaseItemPropsType, Conference } from 'src/types'
import { CARD_MENU_CLASS, CARD_MENU_ITEM_CLASS } from '../CardSettings'
import { CALENDAR_PROVIDERS } from '../../config'

const ConferencesItem = ({ item, analyticsTag }: BaseItemPropsType<Conference>) => {
  const { listingMode } = useUserPreferences()

  const conferenceLocation = useMemo(() => {
    if (item.online) {
      return {
        icon: '🌐',
        label: 'Online',
      }
    }
    if (item.country) {
      return {
        icon: flag(item.country.replace(/[^a-zA-Z ]/g, '')) || '🏳️',
        country: item.country,
        label: item.city,
      }
    }
    return null
  }, [item.online, item.country, item.city])

  const conferenceDate = useMemo(() => {
    if (!item.start_date) {
      return ''
    }
    const monthNames = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ]
    const startDate = new Date(item.start_date)
    const startMnth = monthNames[startDate.getMonth()]
    let value = `${startMnth} ${('0' + startDate.getDate()).slice(-2)}`
    if (!item.end_date || item.end_date === item.start_date) {
      return value
    }
    const endDate = new Date(item.end_date)
    let endValue = ('0' + endDate.getDate()).slice(-2)
    if (endDate.getMonth() !== startDate.getMonth()) {
      endValue = `${monthNames[endDate.getMonth()]} ${endValue}`
    }
    return `${value} - ${endValue}`
  }, [item.start_date, item.end_date])

  const differenceInDays = useMemo(() => {
    if (!item.start_date) {
      return 0
    }
    const startDate = new Date(item.start_date)
    const currentDate = new Date()
    const diffTime = startDate.getTime() - currentDate.getTime()
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }, [item.start_date])

  const calendarProvidersMenu = useMemo(() => {
    return Object.entries(CALENDAR_PROVIDERS).map(([key, { Logo, name, addToCalendar }]) => {
      const startDate =
        new Date(item.start_date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
      const endDate = new Date(item.end_date).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
      const location = conferenceLocation
        ? `${conferenceLocation.country ? `${conferenceLocation.country}-` : ''}${
            conferenceLocation.label
          }`
        : ''
      return (
        <MenuItem
          key={key}
          className={CARD_MENU_ITEM_CLASS}
          onClick={() => {
            addToCalendar({
              title: `${item.title}, ${conferenceLocation?.label || ''}`,
              startDate,
              endDate,
              description: `Find out more at ${item.url}.\nThis event was added via Hackertab.dev`,
              location: location,
            })
          }}
        >
          <Logo className="mr-1.5 inline-block size-4 rounded align-sub" /> Add to {name}
        </MenuItem>
      )
    })
  }, [])

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={item}
      showBookmarkAction={false}
      customActions={[
        {
          label: 'Add to Calendar',
          Component: (
            <Menu
              menuButton={
                <div className="pointer-events-auto mb-1.5 mr-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full border-0 bg-card-action-bg p-0 text-lg leading-3 text-card-action-fg opacity-100 shadow-md transition-opacity duration-300 focus-visible:opacity-100 md:opacity-0 md:group-hover/card-row:opacity-100">
                  <LiaCalendarPlus />
                </div>
              }
              portal={true}
              transition
              menuClassName={CARD_MENU_CLASS}
              direction={'bottom'}
              align="start"
            >
              {calendarProvidersMenu}
            </Menu>
          ),
        },
      ]}
      cardItem={
        <>
          <CardLink
            link={item.url}
            analyticsAttributes={{
              [Attributes.TRIGERED_FROM]: 'card',
              [Attributes.TITLE]: item.title,
              [Attributes.LINK]: item.url,
              [Attributes.SOURCE]: analyticsTag,
            }}
          >
            <div>
              {differenceInDays < 0 && (
                <span className="mr-1 inline-flex h-5 items-center justify-center rounded-full bg-[#dd5353] px-1.5 text-xs lowercase text-white">
                  Ended
                </span>
              )}{' '}
              <span className="mr-1.5 inline-block align-[-0.125em] text-[#99a2ac]">
                {conferenceLocation?.icon}
              </span>
              {item.title}
            </div>
          </CardLink>
          {listingMode === 'normal' ? (
            <>
              <CardMetaContainer layout="block">
                <CardMetaItem noWrap icon={<IoIosPin />}>
                  {conferenceLocation?.label}
                </CardMetaItem>
                <CardMetaItem noWrap icon={<MdAccessTime />}>
                  {differenceInDays > 0
                    ? `In ${differenceInDays} days, ${conferenceDate}`
                    : differenceInDays === 0
                    ? `Ongoing, ${conferenceDate}`
                    : `${conferenceDate}`}
                </CardMetaItem>
                <CardMetaItem noWrap>
                  <ColoredLanguagesBadge languages={item.tags} />
                </CardMetaItem>
              </CardMetaContainer>
            </>
          ) : (
            <CardMetaContainer layout="block">
              <CardMetaItem noWrap icon={<MdAccessTime />}>
                {conferenceDate}
              </CardMetaItem>
            </CardMetaContainer>
          )}
        </>
      }
    />
  )
}

export default ConferencesItem
