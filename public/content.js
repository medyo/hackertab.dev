const acceptedTypes = ['TOKEN_RECEIVED', 'ERROR_RECEIVED']
const acceptedProviders = ['google', 'github']
let oauthResultForwarded = false

// Receive the OAuth callback from hackertab.dev and forward it once to the extension.
window.addEventListener('message', (event) => {
  if (
    event.source !== window ||
    event.origin !== window.location.origin ||
    !event.data ||
    typeof event.data !== 'object' ||
    !acceptedTypes.includes(event.data.type) ||
    oauthResultForwarded
  ) {
    return
  }

  if (
    event.data.type === 'TOKEN_RECEIVED' &&
    (typeof event.data.access_token !== 'string' ||
      !acceptedProviders.includes(event.data.provider))
  ) {
    return
  }

  if (event.data.type === 'ERROR_RECEIVED' && typeof event.data.error !== 'string') {
    return
  }

  oauthResultForwarded = true
  chrome.runtime.sendMessage({
    type: event.data.type,
    ...(event.data.type === 'TOKEN_RECEIVED'
      ? { access_token: event.data.access_token, provider: event.data.provider }
      : { error: event.data.error }),
  })
})
