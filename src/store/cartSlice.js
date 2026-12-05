import { createSlice } from '@reduxjs/toolkit'
import { effectivePrice } from '../utils/products.js'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addProduct(state, { payload: { product, quantity = 1 } }) {
      const existing = state.items.find(({ id }) => id === product.id)
      if (existing) {
        Object.assign(existing, product, { quantity: existing.quantity + quantity })
      } else {
        state.items.push({ ...product, quantity })
      }
    },
    setQuantity(state, { payload: { id, quantity } }) {
      const item = state.items.find((line) => line.id === id)
      if (item && Number.isInteger(quantity) && quantity >= 1) item.quantity = quantity
    },
    removeProduct(state, { payload: id }) {
      state.items = state.items.filter((item) => item.id !== id)
    },
    completeOrder(state, { payload: lines }) {
      const submitted = new Map(lines.map(({ id, quantity }) => [id, quantity]))
      for (const item of state.items) item.quantity -= submitted.get(item.id) ?? 0
      state.items = state.items.filter(({ quantity }) => quantity > 0)
    },
  },
})

export const { addProduct, setQuantity, removeProduct, completeOrder } = cartSlice.actions
export default cartSlice.reducer
export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) => state.cart.items.reduce((sum, { quantity }) => sum + quantity, 0)
export const selectCartTotal = (state) => state.cart.items.reduce(
  (sum, item) => sum + Math.round(effectivePrice(item) * 100) * item.quantity, 0,
) / 100
