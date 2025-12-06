import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  ids: string[];
  toggleItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggleItem: (productId) => {
        const { ids } = get();
        const newIds = ids.includes(productId)
          ? ids.filter((id) => id !== productId)
          : [...ids, productId];
        set({ ids: newIds });
      },
      isInWishlist: (productId) => get().ids.includes(productId),
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
