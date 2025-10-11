import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Camper } from "@/types/camper";
import { getCampers } from "../api/api";

type Filters = {
  location?: string;
  transmission?: string;
  form?: string;
  ac?: boolean;
  kitchen?: boolean;
  bathroom?: boolean;
  tv?: boolean;
};

type CamperStore = {
  campers: Camper[];
  filters: Filters;
  favorites: string[];
  visibleCount: number;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  setVisibleCount: (count: number) => void;
  setFilters: (filters: Filters) => void;
  toggleFavorite: (id: string) => void;
  filteredCampers: () => Camper[];
  fetchCampers: () => Promise<void>;
};

export const useCamperStore = create<CamperStore>()(
  persist(
    (set, get) => ({
      campers: [],
      filters: {},
      favorites: [],
      visibleCount: 5,
      isLoading: false,
      setLoading: (loading) => set({ isLoading: loading }),
      setVisibleCount: (count) => set({ visibleCount: count }),
      setFilters: (filters) => set({ filters }),
      toggleFavorite: (id) => {
        const { favorites } = get();
        if (favorites.includes(id)) {
          set({ favorites: favorites.filter((favId) => favId !== id) });
        } else {
          set({ favorites: [...favorites, id] });
        }
      },
      filteredCampers: () => {
        const { campers, filters } = get();
        return campers.filter((camper) => {
          if (
            filters.location &&
            !camper.location
              .toLowerCase()
              .includes(filters.location.toLowerCase())
          ) {
            return false;
          }
          if (filters.form && camper.form !== filters.form) {
            return false;
          }
          if (filters.ac !== undefined && camper.AC !== filters.ac) {
            return false;
          }
          if (
            filters.transmission &&
            camper.transmission?.toLowerCase() !==
              filters.transmission.toLowerCase()
          ) {
            return false;
          }

          if (
            filters.kitchen !== undefined &&
            camper.kitchen !== filters.kitchen
          ) {
            return false;
          }
          if (filters.tv !== undefined && camper.TV !== filters.tv) {
            return false;
          }
          if (
            filters.bathroom !== undefined &&
            camper.bathroom !== filters.bathroom
          ) {
            return false;
          }
          return true;
        });
      },
      fetchCampers: async () => {
        set({ isLoading: true });
        try {
          set({ campers: (await getCampers()).items });
        } catch (err) {
          console.error("Failed to fetch campers data", err);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "camper-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
);
