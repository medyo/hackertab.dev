const RELOAD_STORAGE_KEY = 'hackertab:chunk-load-reload'

export const isChunkLoadError = (error: unknown): boolean => {
  const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
  return /ChunkLoadError|Loading (?:CSS )?chunk .+ failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS for/i.test(
    message
  )
}

export const reloadApp = () => window.location.reload()

export const installChunkLoadRecovery = () => {
  let reloadRequested = false

  window.addEventListener('vite:preloadError', (event) => {
    if (!isChunkLoadError(event.payload) || !window.navigator.onLine || reloadRequested) {
      return
    }

    try {
      // The bundled module URL identifies the running build. Do not retry that
      // build again after a reload, even when stale HTML or a network issue persists.
      if (window.sessionStorage.getItem(RELOAD_STORAGE_KEY) === import.meta.url) {
        return
      }
      window.sessionStorage.setItem(RELOAD_STORAGE_KEY, import.meta.url)
    } catch {
      // Without persistent tab storage we cannot safely prevent a reload loop.
      return
    }

    reloadRequested = true
    reloadApp()
    // Let the import reject so the error boundary remains available if navigation fails.
  })
}
