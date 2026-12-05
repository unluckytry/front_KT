import React from 'react'
import { Link } from 'react-router-dom'
import styles from './SectionHeading.module.css'

export default function SectionHeading({ title, to, action, page = false }) {
  const Title = page ? 'h1' : 'h2'
  return (
    <div className={styles.heading}>
      <Title>{title}</Title>
      {to && <><span className={styles.line} aria-hidden="true" /><Link className={styles.link} to={to}>{action}</Link></>}
    </div>
  )
}
