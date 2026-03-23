import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// TODO: Add max favorites limit with user notification to prevent unbounded
// TODO: Add export/import functionality for favorites (JSON download/upload)
interface FavoritesState {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id)
            ? state.ids.filter((fid) => fid !== id)
            : [...state.ids, id],
        })),
      remove: (id) =>
        set((state) => ({
          ids: state.ids.filter((fid) => fid !== id),
        })),
      clear: () => set({ ids: [] }),
    }),
    {
      name: "spacex-favorites",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

//use this in components to avoid full-store re-renders
export function useIsFavorite(id: string): boolean {
  return useFavoritesStore((state) => state.ids.includes(id));
}
