import { StateStorage } from 'zustand/middleware'

const localStateStore: StateStorage = {
  getItem: (name: string) => {
    try {
      const value = localStorage.getItem(name)
      return value ? value : null
    } catch {
      return null
    }
  },
  setItem: (name: string, value: string) => {
    try {
      window.localStorage.setItem(name, value)
    } catch {
      // Keep the last successfully persisted value when storage is unavailable
      // or full.
    }
  },
  removeItem: (name: string) => {
    try {
      window.localStorage.removeItem(name)
    } catch {
      // Storage may be disabled by the browser.
    }
  },
}

export default localStateStore
