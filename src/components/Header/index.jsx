import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartCount } from '../../store/cartSlice'
import logo from '../../assets/icons/logo.svg'
import bag from '../../assets/icons/bag.svg'
import styles from './Header.module.css'

const links = [
  ['/', 'Main Page'],
  ['/categories', 'Categories'],
  ['/products', 'All products'],
  ['/sales', 'All sales'],
]

export default function Header() {
  const count = useSelector(selectCartCount)
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" aria-label="Garden Shop home">
          <img className={styles.logo} src={logo} alt="" width="64" height="64" />
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
        <NavLink to="/cart" className={styles.cart} aria-label={`Shopping cart, ${count} items`}>
          <img src={bag} alt="" width="48" height="48" />
          {count > 0 && <span className={styles.count}>{count}</span>}
        </NavLink>
      </div>
    </header>
  )
}
