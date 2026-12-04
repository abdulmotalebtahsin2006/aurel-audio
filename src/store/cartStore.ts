import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AurelProduct } from '../data/products'

type CartLine = { product: AurelProduct; quantity: number }

type AurelStore = {
  cart: CartLine[]
  wishlist: AurelProduct[]
  addToCart: (product: AurelProduct) => void
  removeFromCart: (productId: string) => void
  changeQuantity: (productId: string, quantity: number) => void
  toggleWishlist: (product: AurelProduct) => void
  clearCart: () => void
}

export const useAurelStore = create<AurelStore>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      addToCart: (product) => set((state) => {
        const existing = state.cart.find((line) => line.product.id === product.id)
        return {
          cart: existing
            ? state.cart.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
            : [...state.cart, { product, quantity: 1 }],
        }
      }),
      removeFromCart: (productId) => set((state) => ({ cart: state.cart.filter((line) => line.product.id !== productId) })),
      changeQuantity: (productId, quantity) => set((state) => ({
        cart: quantity < 1
          ? state.cart.filter((line) => line.product.id !== productId)
          : state.cart.map((line) => line.product.id === productId ? { ...line, quantity } : line),
      })),
      toggleWishlist: (product) => set((state) => ({
        wishlist: state.wishlist.some((item) => item.id === product.id)
          ? state.wishlist.filter((item) => item.id !== product.id)
          : [...state.wishlist, product],
      })),
      clearCart: () => set({ cart: [] }),
    }),
    { name: 'aurel-audio-store-v1' },
  ),
)
