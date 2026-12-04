import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Heart, Menu, ShoppingBag, X } from 'lucide-react'
import { useAurelStore } from '../store/cartStore'
import './site-shell.css'

const menuItems = [
  { label: 'Home', to: '/' },
  { label: 'Explore products', to: '/products' },
  { label: 'Our story', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Frequently asked questions', to: '/faq' },
]

export default function SiteShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const cartCount = useAurelStore((state) => state.cart.reduce((sum, line) => sum + line.quantity, 0))
  const wishlistCount = useAurelStore((state) => state.wishlist.length)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="aurel-header">
        <Link to="/" className="aurel-wordmark" onClick={closeMenu}>AUREL<span>®</span></Link>
        <div className="aurel-header-actions">
          <NavLink to="/wishlist" className="aurel-icon-link" aria-label={`Wishlist, ${wishlistCount} saved items`} onClick={closeMenu}>
            <Heart size={19} strokeWidth={1.65} /><span>{wishlistCount}</span>
          </NavLink>
          <NavLink to="/cart" className="aurel-icon-link" aria-label={`Shopping bag, ${cartCount} items`} onClick={closeMenu}>
            <ShoppingBag size={19} strokeWidth={1.65} /><span>{cartCount}</span>
          </NavLink>
          <button className={`aurel-menu-button ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="aurel-menu-backdrop" onClick={closeMenu}>
          <nav className="aurel-menu-panel" aria-label="Main menu" onClick={(event) => event.stopPropagation()}>
            <div className="aurel-menu-heading"><span>EXPLORE AUREL</span><span>MENU / 01—05</span></div>
            <div className="aurel-menu-links">
              {menuItems.map((item, index) => (
                <NavLink key={item.to} to={item.to} onClick={closeMenu}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{item.label}<b>↗</b>
                </NavLink>
              ))}
            </div>
            <div className="aurel-menu-footer">
              <NavLink to="/wishlist" onClick={closeMenu}>Saved items ({wishlistCount})</NavLink>
              <NavLink to="/cart" onClick={closeMenu}>Shopping bag ({cartCount})</NavLink>
            </div>
          </nav>
        </div>
      )}
      <Outlet />
    </>
  )
}
