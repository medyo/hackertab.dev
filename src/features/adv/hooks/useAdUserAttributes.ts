import { useMemo } from 'react'
import { useMediaQuery } from 'react-responsive'
import { useAuth } from 'src/features/auth'
import { useUserPreferences } from 'src/stores/preferences'
import { diffBetweenTwoDatesInDays } from 'src/utils/DateUtils'
import { getBrowserName, isProduction, isWebOrExtensionVersion } from 'src/utils/Environment'
import { getAppVersion } from 'src/utils/Os'

export const useAdUserAttributes = () => {
  const { isConnected, user } = useAuth()
  const { userSelectedTags, cards, firstSeenDate } = useUserPreferences()
  const isMobile = useMediaQuery({ maxWidth: 767 })

  return useMemo(
    () => ({
      platform: isWebOrExtensionVersion(),
      browser: getBrowserName(),
      version: getAppVersion() || '0.0.0',
      device: isMobile ? 'mobile' : 'desktop',
      environment: isProduction() ? 'prod' : 'dev',
      userTags: userSelectedTags.map((tag) => tag.label),
      cards: cards.map((card) => card.name),
      firstSeenDate,
      isConnected,
      isSupporter: user?.isSupporter || false,
      usageInDays: diffBetweenTwoDatesInDays(firstSeenDate, Date.now()),
    }),
    [userSelectedTags, firstSeenDate, cards, isMobile, isConnected, user?.isSupporter]
  )
}
