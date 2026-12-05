import React from 'react'
import styles from './QuantityControl.module.css'

export default function QuantityControl({ value, onChange, disabled = false, label = 'Quantity' }) {
  return (
    <div className={styles.quantity} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={disabled || value <= 1}
        aria-label={`Decrease ${label.toLowerCase()}`}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={disabled}
        aria-label={`Increase ${label.toLowerCase()}`}>+</button>
    </div>
  )
}
