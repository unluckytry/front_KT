import React from 'react'
import styles from './ProductFilters.module.css'

export default function ProductFilters({ filters, onChange, salesOnly }) {
  return (
    <div className={styles.filters} aria-label="Product filters">
      <div className={styles.group}>
        <span>Price</span>
        <input aria-label="Minimum price" inputMode="decimal" type="number" min="0" placeholder="from"
          value={filters.min} onChange={(event) => onChange('min', event.target.value)} />
        <input aria-label="Maximum price" inputMode="decimal" type="number" min="0" placeholder="to"
          value={filters.max} onChange={(event) => onChange('max', event.target.value)} />
      </div>
      {!salesOnly && (
        <label className={styles.group}>
          Discounted items
          <input type="checkbox" checked={filters.discounted}
            onChange={(event) => onChange('discounted', event.target.checked ? '1' : '')} />
        </label>
      )}
      <label className={styles.group}>
        Sorted
        <select value={filters.sort} onChange={(event) => onChange('sort', event.target.value)}>
          <option value="">by default</option>
          <option value="newest">newest</option>
          <option value="price-asc">price: low to high</option>
          <option value="price-desc">price: high to low</option>
        </select>
      </label>
    </div>
  )
}
