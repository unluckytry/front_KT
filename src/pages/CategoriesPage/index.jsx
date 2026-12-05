import React from 'react'
import CategoryList from '../../components/CategoryList'
import QueryMessage from '../../components/QueryMessage'
import SectionHeading from '../../components/SectionHeading'
import { useCategoriesQuery } from '../../store/shopApi'
import styles from './CategoriesPage.module.css'

export default function CategoriesPage() {
  const { data, isLoading, isError, refetch } = useCategoriesQuery()
  return (
    <div className={`container page ${styles.page}`}>
      <SectionHeading title="Categories" page />
      {isLoading ? <QueryMessage loading /> : isError
        ? <QueryMessage error="Categories could not be loaded." retry={refetch} />
        : data?.length ? <CategoryList categories={data} /> : <QueryMessage>No categories are available.</QueryMessage>}
    </div>
  )
}
