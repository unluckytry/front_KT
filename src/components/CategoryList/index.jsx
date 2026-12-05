import React from 'react'
import { Link } from 'react-router-dom'
import { imageUrl } from '../../store/shopApi'
import styles from './CategoryList.module.css'

export default function CategoryList({ categories, featured = false }) {
  return (
    <div className={`${styles.list} ${featured ? styles.featured : ''}`}>
      {categories.map((category) => (
        <Link key={category.id} to={`/categories/${category.id}`} className={styles.category}>
          <img src={imageUrl(category.image)} alt="" loading="lazy" />
          <span>{category.title}</span>
        </Link>
      ))}
    </div>
  )
}
