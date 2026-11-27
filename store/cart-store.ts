import { create } from "zustand";
import { ProductItem, PROMO_CODE } from "@/lib/products";

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartStoreState {
  items: CartEntry[];
  isCartOpen: boolean;
  isBannerVisible: boolean;
  isSalesPopupOpen: boolean;
  appliedPromo: string | null;
  addItem: (product: ProductItem, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;
  setBannerVisible: (visible: boolean) => void;
  setSalesPopupOpen: (open: boolean) => void;
  applyPromo: (code: string) => boolean;
}

export const useCartStore = create<CartStoreState>((set) => ({
  items: [],
  isCartOpen: false,
  isBannerVisible: true,
  isSalesPopupOpen: false,
  appliedPromo: null,

  addItem: (product, quantity = 1) =>
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        };
      }
      return {
        items: [...state.items, { product, quantity }],
      };
    }),

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((i) => i.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return {
          items: state.items.filter((i) => i.product.id !== productId),
        };
      }
      return {
        items: state.items.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        ),
      };
    }),

  clearCart: () => set({ items: [], appliedPromo: null }),
  setCartOpen: (open) => set({ isCartOpen: open }),
  setBannerVisible: (visible) => set({ isBannerVisible: visible }),
  setSalesPopupOpen: (open) => set({ isSalesPopupOpen: open }),

  applyPromo: (code) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === PROMO_CODE) {
      set({ appliedPromo: PROMO_CODE });
      return true;
    }
    return false;
  },
}));
