import { configureStore } from '@reduxjs/toolkit'
import cart from './cartSlice'
import { shopApi } from './shopApi'

const cartStorageKey = 'garden-shop-cart'

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartStorageKey))
    if (!Array.isArray(saved)) return undefined
    return { cart: { items: saved.filter((item) =>
      Number.isInteger(item?.id) && Number.isInteger(item.quantity) && item.quantity > 0
      && typeof item.title === 'string' && Number.isFinite(item.price),
    ) } }
  } catch {
    return undefined
  }
}

export const store = configureStore({
  reducer: { cart, [shopApi.reducerPath]: shopApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(shopApi.middleware),
  preloadedState: restoreCart(),
})

let previousCart = store.getState().cart
store.subscribe(() => {
  const cartState = store.getState().cart
  if (cartState === previousCart) return
  previousCart = cartState
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cartState.items))
  } catch {
    return
  }
})
