import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import CartItem from '../../components/CartItem'
import ContactForm from '../../components/ContactForm'
import OrderDialog from '../../components/OrderDialog'
import SectionHeading from '../../components/SectionHeading'
import {
  completeOrder, removeProduct, selectCartCount, selectCartItems, selectCartTotal, setQuantity,
} from '../../store/cartSlice'
import { useSendOrderMutation } from '../../store/shopApi'
import { effectivePrice, formatPrice } from '../../utils/products'
import styles from './CartPage.module.css'

export default function CartPage() {
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const count = useSelector(selectCartCount)
  const dispatch = useDispatch()
  const [sendOrder, { isLoading: isBusy }] = useSendOrderMutation({ fixedCacheKey: 'checkout' })
  const [confirmed, setConfirmed] = useState(false)

  async function checkout(fields) {
    const orderedItems = items.map((item) => ({ id: item.id, quantity: item.quantity, price: effectivePrice(item) }))
    await sendOrder({ ...fields, total: total.toFixed(2), items: orderedItems }).unwrap()
    dispatch(completeOrder(orderedItems))
    setConfirmed(true)
  }

  return (
    <div className="container page">
      <SectionHeading title="Shopping cart" to="/products" action="Back to the store" page />
      {items.length ? (
        <div className={styles.layout}>
          <ul className={styles.items}>
            {items.map((item) => (
              <CartItem key={item.id} item={item} disabled={isBusy}
                onRemove={() => dispatch(removeProduct(item.id))}
                onQuantity={(quantity) => dispatch(setQuantity({ id: item.id, quantity }))} />
            ))}
          </ul>
          <aside className={styles.summary}>
            <h2>Order details</h2>
            <p>{count} {count === 1 ? 'item' : 'items'}</p>
            <div className={styles.total}><span>Total</span><strong>{formatPrice(total)}</strong></div>
            <ContactForm onSubmit={checkout} busy={isBusy} button="Order" pending="Sending…" />
          </aside>
        </div>
      ) : (
        <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <Link className="button" to="/products">Continue shopping</Link>
        </div>
      )}
      <OrderDialog open={confirmed} onClose={() => setConfirmed(false)} />
    </div>
  )
}
