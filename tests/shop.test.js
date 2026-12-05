import assert from 'node:assert/strict'
import test from 'node:test'
import cart, { addProduct, completeOrder, selectCartCount, selectCartTotal, setQuantity } from '../src/store/cartSlice.js'
import { effectivePrice, filterProducts, hasDiscount } from '../src/utils/products.js'

const products = [
  { id: 1, title: 'First', price: 10, discont_price: null },
  { id: 2, title: 'Second', price: 10, discont_price: 8 },
  { id: 3, title: 'Third', price: 6, discont_price: 6 },
]

test('price filtering and sorting use the payable price', () => {
  assert.deepEqual(products.map(effectivePrice), [10, 8, 6])
  assert.deepEqual(products.map(hasDiscount), [false, true, false])
  assert.deepEqual(filterProducts(products, { min: '6', max: '8', sort: 'price-asc' }).map(({ id }) => id), [3, 2])
  assert.deepEqual(filterProducts(products, { min: '', max: '', discounted: true }).map(({ id }) => id), [2])
  assert.deepEqual(products.map(({ id }) => id), [1, 2, 3])
})

test('cart combines quantities and uses discounts for the total', () => {
  let state = cart(undefined, addProduct({ product: products[1], quantity: 2 }))
  state = cart(state, addProduct({ product: products[1] }))
  state = cart(state, setQuantity({ id: 2, quantity: 0 }))
  assert.equal(selectCartCount({ cart: state }), 3)
  assert.equal(selectCartTotal({ cart: state }), 24)
})

test('successful order removes submitted quantities and preserves products added while awaiting it', () => {
  let state = cart(undefined, addProduct({ product: products[1], quantity: 2 }))
  state = cart(state, addProduct({ product: products[1] }))
  state = cart(state, addProduct({ product: products[0] }))
  state = cart(state, completeOrder([{ id: 2, quantity: 2 }]))
  assert.deepEqual(state.items.map(({ id, quantity }) => [id, quantity]), [[2, 1], [1, 1]])
})
