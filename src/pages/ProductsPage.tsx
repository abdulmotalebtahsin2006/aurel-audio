import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, ShoppingBag } from 'lucide-react'
import { products } from '../data/products'
import { useAurelStore } from '../store/cartStore'
import './store-pages.css'

export default function ProductsPage() {
  const addToCart = useAurelStore((state) => state.addToCart)
  const toggleWishlist = useAurelStore((state) => state.toggleWishlist)
  const wishlist = useAurelStore((state) => state.wishlist)

  return (
    <main className="store-page">
      <div className="store-page-heading"><span className="store-eyebrow">AUREL AUDIO / THE COLLECTION</span><h1>Explore the<br/><em>collection.</em></h1><p>Six headphone concepts. Each with its own point of view.</p></div>
      <div className="store-product-grid">
        {products.map((product) => {
          const saved = wishlist.some((item) => item.id === product.id)
          return (
            <article className={`store-product-card store-product-card--${product.number}`} key={product.id}>
              <div className="store-product-art"><span>{product.number}</span><div className="store-art-glow"/><div className="store-headphone-shape"><i/><b/><em/></div><button className={`store-save ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button></div>
              <div className="store-product-info"><div><span>{product.category}</span><h2>{product.name}</h2><p>{product.description}</p></div><Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}><ArrowUpRight size={18}/></Link></div>
              <button className="store-add-button" onClick={() => addToCart(product)}><ShoppingBag size={15}/> Add to bag</button>
            </article>
          )
        })}
      </div>
    </main>
  )
}
