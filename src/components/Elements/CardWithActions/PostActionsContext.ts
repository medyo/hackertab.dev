import { createContext, ReactNode } from 'react'

export const PostActionsContext = createContext<{
  toolbar: ReactNode
  setTouchOpen: (open: boolean) => void
} | null>(null)
