import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import Breadcrumbs from '../Breadcrumbs'
import Price from '../Price'
import QuantityControl from '../QuantityControl'
import { addProduct } from '../../store/cartSlice'
import { imageUrl } from '../../store/shopApi'
import styles from './ProductDetails.module.css'

export default function ProductDetails({ product, category }) {
  const dispatch = useDispatch()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const trail = [
    { label: 'Categories', to: '/categories' },
    ...(category ? [{ label: category.title, to: `/categories/${category.id}` }] : []),
    { label: product.title },
  ]

  return (
    <>
      <Breadcrumbs items={trail} />
      <article className={styles.details}>
        <div className={styles.media}>
          <img src={imageUrl(product.image)} alt={product.title} />
        </div>
        <div className={styles.body}>
          <h1>{product.title}</h1>
          <Price product={product} large showDiscount />
          <div className={styles.actions}>
            <QuantityControl value={quantity} onChange={setQuantity} />
            <button type="button" className="button" onClick={() => {
              dispatch(addProduct({ product, quantity }))
              setAdded(true)
            }}>Add to cart</button>
          </div>
          {added && <p className={styles.added} role="status">Added to cart. <Link to="/cart">View cart</Link></p>}
          <section className={styles.description}>
            <h2>Description</h2>
            <p>{product.description || 'No description is available.'}</p>
          </section>
        </div>
      </article>
    </>
  )
}
