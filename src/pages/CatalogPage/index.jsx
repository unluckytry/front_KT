import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import Breadcrumbs from '../../components/Breadcrumbs'
import ProductFilters from '../../components/ProductFilters'
import ProductGrid from '../../components/ProductGrid'
import QueryMessage from '../../components/QueryMessage'
import SectionHeading from '../../components/SectionHeading'
import { useCategoryQuery, useProductsQuery } from '../../store/shopApi'
import { filterProducts } from '../../utils/products'
import NotFoundPage from '../NotFoundPage'
import styles from './CatalogPage.module.css'

const bound = (value) => value && Number.isFinite(Number(value)) && Number(value) >= 0 ? value : ''

export default function CatalogPage({ salesOnly = false }) {
  const { categoryId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = useCategoryQuery(categoryId, { skip: categoryId === undefined })
  const allProducts = useProductsQuery(undefined, { skip: categoryId !== undefined })
  const query = categoryId ? category : allProducts
  const data = query.currentData
  const title = categoryId ? (data?.category?.title ?? 'Category') : salesOnly ? 'Discounted items' : 'All products'
  const products = categoryId ? data?.data ?? [] : data ?? []
  const sort = searchParams.get('sort') ?? ''
  const filters = {
    min: bound(searchParams.get('min')),
    max: bound(searchParams.get('max')),
    discounted: salesOnly || searchParams.get('discounted') === '1',
    sort: ['newest', 'price-asc', 'price-desc'].includes(sort) ? sort : '',
  }
  const filtered = filterProducts(products, filters)

  function updateFilter(name, value) {
    const params = new URLSearchParams(searchParams)
    if (value) params.set(name, value)
    else params.delete(name)
    setSearchParams(params, { replace: true })
  }

  if (categoryId && data === null) return <NotFoundPage />

  return (
    <div className={`container page ${styles.page}`}>
      <Breadcrumbs items={[...(categoryId ? [{ label: 'Categories', to: '/categories' }] : []), { label: title }]} />
      <SectionHeading title={title} page />
      <ProductFilters filters={filters} onChange={updateFilter} salesOnly={salesOnly} />
      {query.isError ? <QueryMessage error="Products could not be loaded." retry={query.refetch} />
        : query.isFetching && data === undefined ? <QueryMessage loading />
        : filtered.length ? <ProductGrid products={filtered} />
        : <QueryMessage>No products match your filters.</QueryMessage>}
    </div>
  )
}
