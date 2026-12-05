export function hasDiscount({ price, discont_price }) {
  return Number.isFinite(discont_price) && discont_price >= 0 && discont_price < price
}

export function effectivePrice(product) {
  return hasDiscount(product) ? product.discont_price : product.price
}

export function discountPercent(product) {
  return Math.round((1 - effectivePrice(product) / product.price) * 100)
}

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price)
}

export function filterProducts(products, { min, max, discounted, sort }) {
  const minimum = min === '' ? 0 : Number(min)
  const maximum = max === '' ? Infinity : Number(max)
  const result = products.filter((product) => {
    const price = effectivePrice(product)
    return price >= minimum && price <= maximum && (!discounted || hasDiscount(product))
  })

  if (sort === 'price-asc') result.sort((a, b) => effectivePrice(a) - effectivePrice(b))
  if (sort === 'price-desc') result.sort((a, b) => effectivePrice(b) - effectivePrice(a))
  if (sort === 'newest') result.sort((a, b) => b.id - a.id)
  return result
}
