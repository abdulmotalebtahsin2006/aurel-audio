import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import './home-page.css'

const CinematicExperience = lazy(() => import('../components/CinematicExperience'))

export default function HomePage() {
  return (
    <main className="aurel-home">
      <section className="brand-intro" aria-label="Aurel Audio introduction">
        <div className="brand-intro-orbit brand-intro-orbit--one" />
        <div className="brand-intro-orbit brand-intro-orbit--two" />
        <div className="brand-intro-copy">
          <span className="brand-intro-eyebrow">A NEW PERSPECTIVE ON PERSONAL AUDIO</span>
          <p className="brand-intro-wordmark">AUREL<span>®</span></p>
          <h1>Hear Beyond<br/><em>Ordinary.</em></h1>
          <p className="brand-intro-description">A headphone concept shaped around thoughtful design, personal expression and the moments that sound makes memorable.</p>
          <span className="brand-intro-note">SIX DISTINCT DESIGNS · ONE LISTENING WORLD</span>
        </div>
        <div className="brand-intro-bottom">
          <span>INTRODUCING AUREL AUDIO</span>
          <span>SCROLL TO BEGIN <ArrowDown size={14}/></span>
        </div>
      </section>

      <Suspense fallback={<div className="experience-loading">Preparing the Aurel experience…</div>}>
        <CinematicExperience />
      </Suspense>

      <section className="home-collection-link">
        <span>THE FULL AUREL COLLECTION</span>
        <h2>Six ways to<br/><em>find your sound.</em></h2>
        <p>Explore each concept, compare their design language and choose the one that speaks to you.</p>
        <Link to="/products">Explore the collection <ArrowUpRight size={17}/></Link>
      </section>
      <footer className="aurel-home-footer">
        <Link to="/" className="aurel-footer-mark">AUREL®</Link>
        <span>HEAR BEYOND ORDINARY.</span>
        <span>© 2026 AUREL AUDIO · CONCEPT STOREFRONT</span>
        <Link to="/about">Our story ↗</Link>
      </footer>
    </main>
  )
}
