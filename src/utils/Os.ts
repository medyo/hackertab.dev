import { version } from '../../package.json'

export const getAppVersion = (): string => {
  try {
    var manifestData = chrome.runtime.getManifest()
    return manifestData.version || version
  } catch (e) {
    return version
  }
}
