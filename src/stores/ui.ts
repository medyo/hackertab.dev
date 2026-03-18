import { create } from 'zustand'

type UiState = {
  dndOverlayVisible: boolean
  setDndOverlayVisible: (visible: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  dndOverlayVisible: false,
  setDndOverlayVisible: (visible) => set({ dndOverlayVisible: visible }),
}))
