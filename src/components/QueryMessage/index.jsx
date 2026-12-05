import React from 'react'
import styles from './QueryMessage.module.css'

export default function QueryMessage({ loading = false, error, retry, children }) {
  return (
    <div className={styles.message} role={error ? 'alert' : 'status'}>
      <p>{loading ? 'Loading…' : error || children}</p>
      {error && retry && <button type="button" className="button" onClick={retry}>Try again</button>}
    </div>
  )
}
