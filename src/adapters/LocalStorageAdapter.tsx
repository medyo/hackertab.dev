import type { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'

type AsyncStorage = NonNullable<Parameters<typeof createAsyncStoragePersister>[0]['storage']>

export const localStorageAdapter: AsyncStorage = {
  getItem: (key: string) => Promise.resolve(window.localStorage.getItem(key)),
  setItem: (key: string, value: string) => Promise.resolve(window.localStorage.setItem(key, value)),
  removeItem: (key: string) => Promise.resolve(window.localStorage.removeItem(key)),
}
