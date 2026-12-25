import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import localStateStore from 'src/utils/LocalStateStorage'

type ClosedCampaignState = {
  closedCampaignIds: string[]
  closeCampaign: (id: string) => void
}

export const useClosedCampaignStore = create(
  persist<ClosedCampaignState>(
    (set) => ({
      closedCampaignIds: [],
      closeCampaign: (id) => set((state) =>
        state.closedCampaignIds.includes(id)
          ? state
          : { closedCampaignIds: [...state.closedCampaignIds, id] }
      ),
    }),
    {
      name: 'ht_closed_campaigns',
      version: 1,
      storage: createJSONStorage(() => localStateStore),
    }
  )
)
