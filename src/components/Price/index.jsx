import React from 'react'
import { discountPercent, effectivePrice, formatPrice, hasDiscount } from '../../utils/products'
import styles from './Price.module.css'

export default function Price({ product, showDiscount = false, large = false }) {
  const discounted = hasDiscount(product)
  return (
    <div className={`${styles.price} ${large ? styles.large : ''}`}>
      <strong>{formatPrice(effectivePrice(product))}</strong>
      {discounted && <del>{formatPrice(product.price)}</del>}
      {discounted && showDiscount && <span className={styles.badge}>-{discountPercent(product)}%</span>}
    </div>
  )
}
