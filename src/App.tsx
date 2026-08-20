import { useState, useEffect } from 'react'
import type { Page } from './types'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import VerticalSocialBar from './components/VerticalSocialBar'
import ColorPaletteDrawer from './components/ColorPaletteDrawer'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import Quality from './pages/Quality'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'

function getInitialState(): { page: Page; productId: string | null } {
  const hash = window.location.hash.replace('#', '')
  if (hash.startsWith('products/')) {
    const productId = hash.split('products/')[1]
    return { page: 'products', productId }
  }
  const validPages: Page[] = ['home', 'about', 'products', 'quality', 'gallery', 'contact']
  if (validPages.includes(hash as Page)) {
    return { page: hash as Page, productId: null }
  }
  return { page: 'home', productId: null }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() => getInitialState().page)
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() => getInitialState().productId)

  useEffect(() => {
    const syncStateFromHash = () => {
      const { page, productId } = getInitialState()
      setCurrentPage(page)
      setSelectedProductId(productId)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', syncStateFromHash)
    window.addEventListener('popstate', syncStateFromHash)

    return () => {
      window.removeEventListener('hashchange', syncStateFromHash)
      window.removeEventListener('popstate', syncStateFromHash)
    }
  }, [])

  const navigate = (page: Page, productId?: string) => {
    const targetHash = productId ? `#products/${productId}` : page === 'home' ? '#' : `#${page}`
    if (window.location.hash !== targetHash) {
      window.history.pushState({ page, productId }, '', targetHash)
    }
    setCurrentPage(page)
    setSelectedProductId(productId ?? null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-cream">
      <Header
        currentPage={currentPage}
        navigate={navigate}
      />

      <main>
        {currentPage === 'home' && <Home navigate={navigate} />}
        {currentPage === 'about' && <About navigate={navigate} />}
        {currentPage === 'products' && (
          <Products
            navigate={navigate}
            initialProductId={selectedProductId}
          />
        )}
        {currentPage === 'quality' && <Quality navigate={navigate} />}
        {currentPage === 'gallery' && <Gallery navigate={navigate} />}
        {currentPage === 'contact' && <Contact navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />
      <ScrollToTop />
      <VerticalSocialBar />
      <ColorPaletteDrawer />
    </div>
  )
}
