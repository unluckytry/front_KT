import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const apiBase = (import.meta.env?.VITE_API_URL || '/api').replace(/\/$/, '')

export function imageUrl(path) {
  if (!path) return undefined
  return `${apiBase}/${path.replace(/^\/+/, '')}`
}

function submit(url, fields) {
  return {
    url,
    method: 'POST',
    body: new URLSearchParams(fields),
    validateStatus: (response, data) => response.ok && data?.status === 'OK',
  }
}

export const shopApi = createApi({
  reducerPath: 'shopApi',
  baseQuery: fetchBaseQuery({ baseUrl: apiBase, timeout: 10000 }),
  endpoints: (build) => ({
    categories: build.query({ query: () => '/categories/all' }),
    category: build.query({
      query: (id) => `/categories/${encodeURIComponent(id)}`,
      transformResponse: (response) => response.status === 'ERR' ? null : response,
    }),
    products: build.query({ query: () => '/products/all' }),
    product: build.query({
      query: (id) => `/products/${encodeURIComponent(id)}`,
      transformResponse: (response) => Array.isArray(response) ? response[0] ?? null : null,
    }),
    sendCoupon: build.mutation({ query: (fields) => submit('/sale/send', fields) }),
    sendOrder: build.mutation({
      query: ({ items, ...fields }) => submit('/order/send', { ...fields, items: JSON.stringify(items) }),
    }),
  }),
})

export const {
  useCategoriesQuery, useCategoryQuery, useProductsQuery, useProductQuery,
  useSendCouponMutation, useSendOrderMutation,
} = shopApi
