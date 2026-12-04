import { useState, type CSSProperties } from 'react'
import CinematicExperience from './components/CinematicExperience'
import SmoothScroll from './components/SmoothScroll'
import { ArrowDown, ArrowRight, ArrowUpRight, AudioWaveform, Menu, ShoppingBag, X } from 'lucide-react'
import './App.css'
import './components/cinematic.css'

type Product = {
  name: string
  type: string
  description: string
  tone: string
  accent: string
  number: string
}

const products: Product[] = [
  { name: 'Aurel One', type: 'Wireless · Noise cancelling', description: 'Your everyday, tuned differently.', tone: 'one', accent: '#b9b5aa', number: '01' },
  { name: 'Aurel Studio', type: 'Studio · Over-ear', description: 'Made for the details that matter.', tone: 'studio', accent: '#a9afb3', number: '02' },
  { name: 'Aurel Air', type: 'Wireless · Lightweight', description: 'A little less weight. A lot more freedom.', tone: 'air', accent: '#c6cfc5', number: '03' },
  { name: 'Aurel Pulse', type: 'Wireless · Entertainment', description: 'Feel every layer of the moment.', tone: 'pulse', accent: '#aeb4c2', number: '04' },
  { name: 'Aurel Play', type: 'Gaming · Wireless', description: 'Stay in the world you are playing.', tone: 'play', accent: '#b9b4ad', number: '05' },
  { name: 'Aurel Signature', type: 'Open-back · Premium', description: 'For the love of listening.', tone: 'signature', accent: '#b6b2a7', number: '06' },
]

function HeadphoneArtwork({ tone = 'one', small = false }: { tone?: string; small?: boolean }) {
  return (
    <svg className={`headphone-art ${small ? 'headphone-art--small' : ''}`} viewBox="0 0 520 430" role="img" aria-label="Stylised headphone product illustration">
      <defs>
        <linearGradient id={`cup-${tone}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f2ec" />
          <stop offset="42%" stopColor="#a7a9a7" />
          <stop offset="100%" stopColor="#555b5d" />
        </linearGradient>
        <linearGradient id={`band-${tone}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#41484b" />
          <stop offset="50%" stopColor="#d6d5ce" />
          <stop offset="100%" stopColor="#62696b" />
        </linearGradient>
        <filter id={`shadow-${tone}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <ellipse cx="260" cy="365" rx="150" ry="20" fill="#4b5050" opacity=".16" filter={`url(#shadow-${tone})`} />
      <g transform="rotate(-13 260 210)">
        <path d="M132 236 C92 70 180 26 260 26 C344 26 427 82 388 240" fill="none" stroke={`url(#band-${tone})`} strokeWidth="31" strokeLinecap="round" />
        <path d="M151 217 C121 87 190 54 260 54 C329 54 398 91 371 218" fill="none" stroke="#f7f5ef" strokeOpacity=".62" strokeWidth="5" strokeLinecap="round" />
        <path d="M132 206 L126 278 M388 206 L394 278" stroke="#72797a" strokeWidth="17" strokeLinecap="round" />
        <rect x="76" y="204" width="105" height="151" rx="42" fill={`url(#cup-${tone})`} stroke="#f6f4ed" strokeWidth="5" />
        <rect x="339" y="204" width="105" height="151" rx="42" fill={`url(#cup-${tone})`} stroke="#f6f4ed" strokeWidth="5" />
        <rect x="91" y="221" width="75" height="117" rx="32" fill="#333a3d" />
        <rect x="354" y="221" width="75" height="117" rx="32" fill="#333a3d" />
        <rect x="101" y="232" width="55" height="94" rx="26" fill="#777f80" opacity=".5" />
        <rect x="364" y="232" width="55" height="94" rx="26" fill="#777f80" opacity=".5" />
        <path d="M105 220 Q126 207 150 220" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" />
        <path d="M368 220 Q389 207 412 220" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bagCount] = useState(0)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <SmoothScroll />
      <main>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Aurel Audio home">AUREL<span>®</span></a>
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          <a href="#collection" onClick={closeMenu}>Headphones</a>
          <a href="#philosophy" onClick={closeMenu}>Our philosophy</a>
          <a href="#experience" onClick={closeMenu}>The Aurel experience</a>
        </nav>
        <div className="header-actions">
          <a className="bag-link" href="#collection" aria-label={`Shopping bag, ${bagCount} items`}>
            <ShoppingBag size={19} strokeWidth={1.7} /><span className="bag-count">{bagCount}</span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> SOUND, RECONSIDERED</p>
          <h1>Hear beyond<br /><em>ordinary.</em></h1>
          <p className="hero-description">Thoughtfully shaped headphones. A more personal connection to every sound, every space, every moment.</p>
          <div className="hero-actions">
            <a className="button button--dark" href="#collection">Explore the collection <ArrowUpRight size={17} /></a>
            <span className="hero-note">DESIGNED TO MOVE WITH YOU</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit hero-orbit--one" />
          <div className="hero-orbit hero-orbit--two" />
          <div className="hero-glow" />
          <div className="hero-product"><HeadphoneArtwork /></div>
          <div className="visual-index"><span>01 / 06</span><span>THE AUREL ONE</span></div>
          <div className="vertical-label">A DIFFERENT WAY TO LISTEN</div>
          <div className="hero-stamp"><AudioWaveform size={18} strokeWidth={1.4} /><span>FIND YOUR<br />FREQUENCY</span></div>
        </div>
        <a href="#collection" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        <div className="hero-side-note">AUREL AUDIO — EST. 2026</div>
      </section>

      <CinematicExperience />

      <section className="intro-strip" id="listening-note">
        <span className="eyebrow">A MORE CONSIDERED LISTENING EXPERIENCE</span>
        <p>Less noise. More <em>meaning.</em></p>
        <span className="intro-mark">A / 001</span>
      </section>

      <section className="collection-section" id="collection">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" /> THE COLLECTION</p><h2>Find your<br /><em>own rhythm.</em></h2></div>
          <p className="section-intro">Six distinct expressions. One shared belief: the best listening experience is the one that feels like yours.</p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className={`product-card product-card--${product.tone}`} key={product.name}>
              <a className="product-visual" href="#experience" aria-label={`Explore ${product.name}`}>
                <span className="product-number">{product.number}</span>
                <div className="product-halo" style={{ '--halo': product.accent } as CSSProperties} />
                <HeadphoneArtwork tone={product.tone} small />
                <span className="product-explore"><ArrowUpRight size={18} /></span>
              </a>
              <div className="product-meta"><div><h3>{product.name}</h3><p>{product.type}</p></div><span className="product-arrow"><ArrowUpRight size={18} /></span></div>
              <p className="product-description">{product.description}</p>
            </article>
          ))}
        </div>
        <div className="collection-foot"><span>01 — 06 / THE AUREL COLLECTION</span><span>MORE TO DISCOVER <ArrowRight size={14} /></span></div>
      </section>

      <section className="philosophy-section" id="philosophy">
        <div className="philosophy-art"><div className="philosophy-ring philosophy-ring--outer" /><div className="philosophy-ring philosophy-ring--inner" /><HeadphoneArtwork tone="signature" /><span className="philosophy-coordinate">23° 48' N&nbsp; / &nbsp;90° 24' E</span></div>
        <div className="philosophy-copy"><p className="eyebrow"><span className="eyebrow-line" /> THE AUREL POINT OF VIEW</p><h2>Good sound is<br />only the <em>beginning.</em></h2><p>We believe the objects you live with should feel as considered as the experiences they create. Every curve, every detail, every listening moment has a reason to be there.</p><a className="text-link" href="#collection">Discover what moves us <ArrowUpRight size={17} /></a></div>
      </section>

      <section className="closing-section">
        <div className="closing-top"><span className="eyebrow">YOUR SOUND. YOUR SPACE.</span><span className="closing-index">AUREL / 2026</span></div>
        <h2>Find your<br /><em>frequency.</em></h2>
        <a className="button button--light" href="#collection">Find your sound <ArrowUpRight size={17} /></a>
        <div className="closing-wave"><AudioWaveform size={120} strokeWidth={0.65} /></div>
      </section>

      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#home">AUREL<span>®</span></a>
        <span className="footer-tagline">HEAR BEYOND ORDINARY.</span>
        <span className="footer-copy">© 2026 AUREL AUDIO. CONCEPT STOREFRONT.</span>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
      </main>
    </>
  )
}

export default App
