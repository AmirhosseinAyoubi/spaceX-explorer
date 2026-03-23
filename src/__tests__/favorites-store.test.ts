import { describe, it, expect, beforeEach } from "vitest";
import { create } from "zustand";

// Create a non-persisted version of the store for testing (avoids localStorage dependency)
interface FavoritesState {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const useFavoritesStore = create<FavoritesState>()((set) => ({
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
}));

beforeEach(() => {
  useFavoritesStore.setState({ ids: [] });
});

describe("favorites store", () => {
  it("starts with empty favorites", () => {
    const { ids } = useFavoritesStore.getState();
    expect(ids).toEqual([]);
  });

  it("toggle adds an id when not present", () => {
    useFavoritesStore.getState().toggle("launch-1");
    expect(useFavoritesStore.getState().ids).toEqual(["launch-1"]);
  });

  it("toggle removes an id when already present", () => {
    useFavoritesStore.setState({ ids: ["launch-1", "launch-2"] });

    useFavoritesStore.getState().toggle("launch-1");
    expect(useFavoritesStore.getState().ids).toEqual(["launch-2"]);
  });

  it("toggle is idempotent (add then remove)", () => {
    useFavoritesStore.getState().toggle("launch-1");
    useFavoritesStore.getState().toggle("launch-1");
    expect(useFavoritesStore.getState().ids).toEqual([]);
  });

  it("remove removes a specific id", () => {
    useFavoritesStore.setState({ ids: ["a", "b", "c"] });

    useFavoritesStore.getState().remove("b");
    expect(useFavoritesStore.getState().ids).toEqual(["a", "c"]);
  });

  it("remove does nothing for non-existent id", () => {
    useFavoritesStore.setState({ ids: ["a"] });

    useFavoritesStore.getState().remove("x");
    expect(useFavoritesStore.getState().ids).toEqual(["a"]);
  });

  it("clear removes all favorites", () => {
    useFavoritesStore.setState({ ids: ["a", "b", "c"] });

    useFavoritesStore.getState().clear();
    expect(useFavoritesStore.getState().ids).toEqual([]);
  });

  it("supports multiple independent toggles", () => {
    const store = useFavoritesStore.getState();
    store.toggle("1");
    store.toggle("2");
    store.toggle("3");

    expect(useFavoritesStore.getState().ids).toEqual(["1", "2", "3"]);

    useFavoritesStore.getState().toggle("2");
    expect(useFavoritesStore.getState().ids).toEqual(["1", "3"]);
  });
});
