import * as Sentry from '@sentry/react'
import { SENTRY_DSN } from 'src/config'
import { isDevelopment } from 'src/utils/Environment'

export const initSentry = () => {
  Sentry.init({
    dsn: SENTRY_DSN,
    release: __SENTRY_RELEASE__,
    sendDefaultPii: false,
    enabled: !isDevelopment(),
    integrations: [
      Sentry.replayIntegration({
        maskAllText: true,
        maskAllInputs: true,
        blockAllMedia: true,
      }),
    ],
    replaysSessionSampleRate: 0.01,
    replaysOnErrorSampleRate: 1.0,
  })
}

export const identifySentryUser = (user: { [key: string]: any }) => {
  Sentry.setUser(user)
}
