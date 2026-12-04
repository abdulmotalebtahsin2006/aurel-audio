import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteShell from './components/SiteShell'
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import { CartPage, WishlistPage, InfoPage, ProductDetailPage } from './pages/StoreUtilityPages'
import SmoothScroll from './components/SmoothScroll'
import './App.css'
import './components/cinematic.css'

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <Routes>
        <Route element={<SiteShell />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/:productId" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="about" element={<InfoPage eyebrow="THE AUREL POINT OF VIEW" title="Sound, reconsidered." body="Aurel is a headphone concept built around considered design, personal listening and the details that shape everyday experiences." />} />
          <Route path="contact" element={<InfoPage eyebrow="GET IN TOUCH" title="We would like to hear from you." body="Contact details will be added when the Aurel Audio brand and storefront information are finalised." />} />
          <Route path="faq" element={<InfoPage eyebrow="HELP / INFORMATION" title="Frequently asked questions." body="Product specifications, delivery, returns and support information will be published once the concept products are finalised." />} />
          <Route path="*" element={<InfoPage eyebrow="404 / NOT FOUND" title="This page is not here." body="The page may have moved. Explore the Aurel collection instead." />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
