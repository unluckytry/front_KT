import React from 'react'
import { useParams } from 'react-router-dom'
import ProductDetails from '../../components/ProductDetails'
import QueryMessage from '../../components/QueryMessage'
import { useCategoriesQuery, useProductQuery } from '../../store/shopApi'
import NotFoundPage from '../NotFoundPage'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { productId } = useParams()
  const product = useProductQuery(productId)
  const categories = useCategoriesQuery()

  if (product.currentData === null) return <NotFoundPage />

  return (
    <div className={`container page ${styles.page}`}>
      {product.isError ? <QueryMessage error="This product could not be loaded." retry={product.refetch} />
        : !product.currentData ? <QueryMessage loading />
        : <ProductDetails key={productId} product={product.currentData}
            category={categories.data?.find(({ id }) => id === product.currentData.categoryId)} />}
    </div>
  )
}
