import { create } from 'zustand'

type UiState = {
  dndOverlayVisible: boolean
  settingsDrawerOpen: boolean
  setDndOverlayVisible: (visible: boolean) => void
  setSettingsDrawerOpen: (open: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  dndOverlayVisible: false,
  settingsDrawerOpen: false,
  setDndOverlayVisible: (visible) => set({ dndOverlayVisible: visible }),
  setSettingsDrawerOpen: (open) => set({ settingsDrawerOpen: open }),
}))
