import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CategoryList from '../../components/CategoryList'
import ContactForm from '../../components/ContactForm'
import ProductGrid from '../../components/ProductGrid'
import QueryMessage from '../../components/QueryMessage'
import SectionHeading from '../../components/SectionHeading'
import { useCategoriesQuery, useProductsQuery, useSendCouponMutation } from '../../store/shopApi'
import { hasDiscount } from '../../utils/products'
import styles from './HomePage.module.css'

export default function HomePage() {
  const categories = useCategoriesQuery()
  const products = useProductsQuery()
  const [submitCoupon] = useSendCouponMutation()
  const [couponSent, setCouponSent] = useState(false)
  const saleItems = products.data?.filter(hasDiscount).slice(0, 4) ?? []

  async function requestCoupon(fields) {
    await submitCoupon(fields).unwrap()
    setCouponSent(true)
  }

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <h1>Amazing Discounts on Garden Products!</h1>
          <Link className="button" to="/sales">Check out</Link>
        </div>
      </section>
      <div className="container">
        <section className={styles.section}>
          <SectionHeading title="Categories" to="/categories" action="All categories" />
          {categories.isLoading ? <QueryMessage loading /> : categories.isError
            ? <QueryMessage error="Categories could not be loaded." retry={categories.refetch} />
            : <CategoryList categories={categories.data?.slice(0, 4) ?? []} featured />}
        </section>
        <section className={`${styles.section} ${styles.coupon}`}>
          <h2>5% off on the first order</h2>
          <div className={styles.couponBody}>
            <div className={styles.couponPicture} aria-hidden="true" />
            <div className={styles.couponForm}>
              {couponSent ? <p className={styles.success} role="status">Your discount request has been sent!</p>
                : <ContactForm theme="promo" onSubmit={requestCoupon} button="Get a discount" pending="Sending…" />}
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <SectionHeading title="Sale" to="/sales" action="All sales" />
          {products.isLoading ? <QueryMessage loading /> : products.isError
            ? <QueryMessage error="Products could not be loaded." retry={products.refetch} />
            : saleItems.length ? <ProductGrid products={saleItems} /> : <QueryMessage>No discounted products yet.</QueryMessage>}
        </section>
      </div>
    </>
  )
}
