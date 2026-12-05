import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addProduct } from '../../store/cartSlice'
import { imageUrl } from '../../store/shopApi'
import { discountPercent, hasDiscount } from '../../utils/products'
import Price from '../Price'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const timeout = useRef()
  const url = `/products/${product.id}`

  useEffect(() => () => clearTimeout(timeout.current), [])

  function add() {
    dispatch(addProduct({ product }))
    setAdded(true)
    clearTimeout(timeout.current)
    timeout.current = setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link className={styles.imageLink} to={url} aria-label={product.title}>
          <img src={imageUrl(product.image)} alt="" loading="lazy" />
        </Link>
        {hasDiscount(product) && <span className={styles.discount}>-{discountPercent(product)}%</span>}
        <button type="button" className={`button ${styles.add}`} onClick={add}
          aria-label={`Add ${product.title} to cart`}>
          <span aria-live="polite">{added ? 'Added to cart' : 'Add to cart'}</span>
        </button>
      </div>
      <div className={styles.info}>
        <Link className={styles.title} to={url} title={product.title}>{product.title}</Link>
        <Price product={product} />
      </div>
    </article>
  )
}
