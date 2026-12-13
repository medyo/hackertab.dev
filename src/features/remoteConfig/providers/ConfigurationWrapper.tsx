import React, { createContext, useContext, useEffect } from 'react'
import { useGetRemoteConfig } from '../api/getRemoteConfig'
import { useRemoteConfigStore } from '../stores/remoteConfig'

type ConfigurationWrapperProps = {
  children: React.ReactNode
}

type RemoteConfigStatus = {
  isLoading: boolean
  isError: boolean
  retry: () => void
}

const RemoteConfigStatusContext = createContext<RemoteConfigStatus>({
  isLoading: true,
  isError: false,
  retry: () => undefined,
})

export const useRemoteConfigStatus = () => useContext(RemoteConfigStatusContext)

export const ConfigurationWrapper = ({ children }: ConfigurationWrapperProps) => {
  const setRemoteConfig = useRemoteConfigStore((s) => s.setRemoteConfig)
  const hasRemoteConfig = useRemoteConfigStore((s) => s.hasRemoteConfig)

  const {
    isLoading,
    isError,
    data: remoteConfig,
    refetch,
  } = useGetRemoteConfig({
    config: {
      staleTime: 3600000, //1 Hour
      cacheTime: 86400000, // 1 Day
    },
  })

  useEffect(() => {
    if (remoteConfig) {
      setRemoteConfig(remoteConfig)
    }
  }, [remoteConfig, setRemoteConfig])

  return (
    <RemoteConfigStatusContext.Provider
      value={{
        isLoading: !hasRemoteConfig && isLoading,
        isError: !hasRemoteConfig && isError,
        retry: () => {
          void refetch()
        },
      }}
    >
      {children}
    </RemoteConfigStatusContext.Provider>
  )
}
