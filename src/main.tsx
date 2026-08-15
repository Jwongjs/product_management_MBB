import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ProductsProvider from './state/ProductsProvider'
import { SEED_PRODUCTS } from './lib/seedProducts'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Cannot mount: no #root element in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <ProductsProvider seed={SEED_PRODUCTS}>
      <App />
    </ProductsProvider>
  </StrictMode>,
)
