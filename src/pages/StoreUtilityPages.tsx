import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useAurelStore } from '../store/cartStore'
import { products } from '../data/products'
import './store-pages.css'

export function CartPage() {
  const cart = useAurelStore((state) => state.cart)
  const changeQuantity = useAurelStore((state) => state.changeQuantity)
  const removeFromCart = useAurelStore((state) => state.removeFromCart)
  return <main className="utility-page"><Link to="/products" className="store-back"><ArrowLeft size={15}/> Continue exploring</Link><span className="store-eyebrow">YOUR SELECTION</span><h1>Shopping <em>bag.</em></h1>
    {cart.length === 0 ? <div className="empty-state"><ShoppingBag size={27}/><h2>Your bag is waiting.</h2><p>Add a headphone concept from the experience or collection.</p><Link to="/products" className="store-primary-button">Explore products</Link></div> :
      <div className="utility-list">{cart.map(({product,quantity})=><article className="utility-row" key={product.id}><div className="utility-number">{product.number}</div><div className="utility-product-copy"><h2>{product.name}</h2><p>{product.category} · Concept product</p></div><div className="quantity-control"><button onClick={()=>changeQuantity(product.id,quantity-1)} aria-label="Decrease quantity"><Minus size={14}/></button><span>{quantity}</span><button onClick={()=>changeQuantity(product.id,quantity+1)} aria-label="Increase quantity"><Plus size={14}/></button></div><button className="utility-remove" onClick={()=>removeFromCart(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={16}/></button></article>)}</div>}
    <p className="store-demo-note">This is a concept storefront. Prices, payment and order placement have not been enabled.</p>
  </main>
}

export function WishlistPage() {
  const wishlist = useAurelStore((state) => state.wishlist)
  const toggleWishlist = useAurelStore((state) => state.toggleWishlist)
  const addToCart = useAurelStore((state) => state.addToCart)
  return <main className="utility-page"><span className="store-eyebrow">KEPT CLOSE</span><h1>Your <em>wishlist.</em></h1>
    {wishlist.length === 0 ? <div className="empty-state"><Heart size={27}/><h2>Nothing saved just yet.</h2><p>Save a product while exploring the Aurel experience.</p><Link to="/products" className="store-primary-button">Explore products</Link></div> :
      <div className="utility-list">{wishlist.map((product)=><article className="utility-row" key={product.id}><div className="utility-number">{product.number}</div><div className="utility-product-copy"><h2>{product.name}</h2><p>{product.category}</p></div><button className="store-add-button compact" onClick={()=>addToCart(product)}><ShoppingBag size={14}/> Add to bag</button><button className="utility-remove" onClick={()=>toggleWishlist(product)} aria-label={`Remove ${product.name} from wishlist`}><Trash2 size={16}/></button></article>)}</div>}
  </main>
}

export function InfoPage({title,eyebrow,body}:{title:string;eyebrow:string;body:string}) {
  return <main className="utility-page info-page"><span className="store-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{body}</p><Link to="/products" className="store-primary-button">Explore the collection</Link></main>
}

export function ProductDetailPage() {
  const productId = window.location.pathname.split('/').pop()
  const product = products.find((item) => item.id === productId)
  const addToCart = useAurelStore((state) => state.addToCart)
  const toggleWishlist = useAurelStore((state) => state.toggleWishlist)
  if (!product) return <InfoPage eyebrow="NOT FOUND" title="Product not found." body="This product page is not available."/>
  return <main className="utility-page detail-page"><Link to="/products" className="store-back"><ArrowLeft size={15}/> Back to collection</Link><div className="detail-layout"><div className={`detail-art store-product-card--${product.number}`}><div className="store-art-glow"/><div className="store-headphone-shape"><i/><b/><em/></div></div><div className="detail-copy"><span className="store-eyebrow">MODEL {product.number} / {product.concept.toUpperCase()}</span><h1>{product.name}</h1><p>{product.description}</p><p className="store-demo-note">Concept model. Product specifications and pricing are to be defined.</p><div className="detail-actions"><button className="store-primary-button" onClick={()=>addToCart(product)}><ShoppingBag size={15}/> Add to bag</button><button className="store-secondary-button" onClick={()=>toggleWishlist(product)}><Heart size={15}/> Save to wishlist</button></div></div></div></main>
}
