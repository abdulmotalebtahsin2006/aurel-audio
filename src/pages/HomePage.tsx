import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './home-page.css'

const CinematicExperience = lazy(() => import('../components/CinematicExperience'))

export default function HomePage() {
  return (
    <main className="aurel-home">
      <Suspense fallback={<div className="experience-loading">Preparing the Aurel experience…</div>}>
        <CinematicExperience />
      </Suspense>
      <section className="home-collection-link">
        <span>THE FULL AUREL COLLECTION</span>
        <h2>Six ways to<br/><em>find your sound.</em></h2>
        <Link to="/products">Explore products <ArrowUpRight size={17}/></Link>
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
