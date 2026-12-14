import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CryptoId } from '../types/crypto';

interface FavoritesState {
  favorites: CryptoId[];
  toggleFavorite: (id: CryptoId) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter((item) => item !== id)
            : [...state.favorites, id],
        })),
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
);