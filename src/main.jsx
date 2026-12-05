import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import ShopLayout from './components/ShopLayout'
import { store } from './store'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ShopLayout />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
