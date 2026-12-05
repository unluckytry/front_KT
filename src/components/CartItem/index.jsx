import React from 'react'
import { Link } from 'react-router-dom'
import QuantityControl from '../QuantityControl'
import Price from '../Price'
import { imageUrl } from '../../store/shopApi'
import styles from './CartItem.module.css'

export default function CartItem({ item, onQuantity, onRemove, disabled }) {
  const url = `/products/${item.id}`
  return (
    <li className={styles.item}>
      <Link className={styles.image} to={url} tabIndex="-1" aria-hidden="true">
        <img src={imageUrl(item.image)} alt="" />
      </Link>
      <div className={styles.body}>
        <div className={styles.row}>
          <Link className={styles.title} to={url}>{item.title}</Link>
          <button type="button" className={styles.remove} onClick={onRemove} disabled={disabled}
            aria-label={`Remove ${item.title}`}>×</button>
        </div>
        <div className={styles.row}>
          <QuantityControl label={`Quantity of ${item.title}`} value={item.quantity} onChange={onQuantity} disabled={disabled} />
          <Price product={{
            price: item.price * item.quantity,
            discont_price: item.discont_price == null ? null : item.discont_price * item.quantity,
          }} />
        </div>
      </div>
    </li>
  )
}
