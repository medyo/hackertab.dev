import { Theme } from 'src/types'

const SYSTEM_THEME_QUERY = '(prefers-color-scheme: dark)'

export const resolveThemePreference = (theme: Theme): Exclude<Theme, 'system'> => {
  if (theme !== 'system') {
    return theme
  }

  return window.matchMedia(SYSTEM_THEME_QUERY).matches ? 'dark' : 'light'
}

export const applyThemePreference = (theme: Theme) => {
  const mediaQuery = window.matchMedia(SYSTEM_THEME_QUERY)
  const applyTheme = () => {
    document.documentElement.dataset.theme = resolveThemePreference(theme)
  }

  applyTheme()
  if (theme !== 'system') {
    return undefined
  }

  mediaQuery.addEventListener('change', applyTheme)
  return () => mediaQuery.removeEventListener('change', applyTheme)
}
