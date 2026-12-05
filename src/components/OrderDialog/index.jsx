import React, { useEffect, useRef } from 'react'
import styles from './OrderDialog.module.css'

export default function OrderDialog({ open, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    if (open && !element.open) element.showModal()
    if (!open && element.open) element.close()
  }, [open])

  return (
    <dialog className={styles.dialog} ref={dialog} aria-labelledby="order-title" onClose={onClose}>
      <div className={styles.heading}>
        <h2 id="order-title">Congratulations!</h2>
        <button type="button" onClick={() => dialog.current.close()} aria-label="Close confirmation" autoFocus>×</button>
      </div>
      <p>Your order has been successfully placed on the website.</p>
      <p>A manager will contact you shortly to confirm your order.</p>
    </dialog>
  )
}
