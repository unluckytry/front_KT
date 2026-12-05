import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Breadcrumbs.module.css'

export default function Breadcrumbs({ items }) {
  return (
    <nav className={styles.trail} aria-label="Breadcrumb">
      <ol>
        {[{ label: 'Main Page', to: '/' }, ...items].map(({ label, to }) => (
          <li key={to ?? label}>
            {to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
