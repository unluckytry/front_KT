import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/icons/logo.svg'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <div className={`container page ${styles.page}`}>
      <div className={styles.code} aria-hidden="true">4<img src={logo} alt="" />4</div>
      <h1>Page Not Found</h1>
      <p>We couldn’t find the page you were looking for.</p>
      <Link className="button" to="/">Go Home</Link>
    </div>
  )
}
