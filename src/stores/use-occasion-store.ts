import { create } from 'zustand';

import type { Occasion } from '../constants/occasions';

interface OccasionStore {
  occasion: Occasion;
  setOccasion: (occasion: Occasion) => void;
}

/** The occasion the visitor last chose or opened; booking starts from it. */
export const useOccasionStore = create<OccasionStore>()((set) => ({
  occasion: 'parties',
  setOccasion: (occasion) => set({ occasion }),
}));
