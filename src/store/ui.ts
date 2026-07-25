import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

interface WishlistState {
  ids: string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const ids = get().ids;
        set({
          ids: ids.includes(productId)
            ? ids.filter((id) => id !== productId)
            : [...ids, productId],
        });
      },
      has: (productId) => get().ids.includes(productId),
      clear: () => set({ ids: [] }),
    }),
    { name: "aurelia-wishlist" }
  )
);

interface CompareState {
  products: Product[];
  add: (product: Product) => void;
  remove: (productId: string) => void;
  clear: () => void;
  has: (productId: string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      products: [],
      add: (product) => {
        if (get().products.length >= 3) return;
        if (get().has(product.id)) return;
        set({ products: [...get().products, product] });
      },
      remove: (productId) =>
        set({ products: get().products.filter((p) => p.id !== productId) }),
      clear: () => set({ products: [] }),
      has: (productId) => get().products.some((p) => p.id === productId),
    }),
    { name: "aurelia-compare" }
  )
);

interface RecentlyViewedState {
  ids: string[];
  add: (productId: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (productId) => {
        const filtered = get().ids.filter((id) => id !== productId);
        set({ ids: [productId, ...filtered].slice(0, 8) });
      },
    }),
    { name: "aurelia-recent" }
  )
);

interface UIState {
  preloaderDone: boolean;
  setPreloaderDone: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  preloaderDone: false,
  setPreloaderDone: (v) => set({ preloaderDone: v }),
  searchOpen: false,
  setSearchOpen: (v) => set({ searchOpen: v }),
  mobileNavOpen: false,
  setMobileNavOpen: (v) => set({ mobileNavOpen: v }),
  soundEnabled: false,
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
}));
