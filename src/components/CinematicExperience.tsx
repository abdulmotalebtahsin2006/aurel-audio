import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Compass, RotateCcw, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Group, PerspectiveCamera } from 'three'
import HeadphoneModel from '../scenes/HeadphoneModel'
import { aurelOneFeatures, type AurelFeature } from '../data/aurelOneFeatures'
import { products } from '../data/products'
import { useAurelStore } from '../store/cartStore'
import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

function CameraBridge({ onReady }: { onReady: (camera: PerspectiveCamera) => void }) {
  const { camera } = useThree()
  useLayoutEffect(() => {
    onReady(camera as PerspectiveCamera)
  }, [camera, onReady])
  return null
}

export default function CinematicExperience() {
  const sectionRef = useRef<HTMLElement>(null)
  const modelRef = useRef<Group>(null)
  const cameraRef = useRef<PerspectiveCamera | null>(null)
  const [activeFeature, setActiveFeature] = useState<AurelFeature | null>(null)
  const addToCart = useAurelStore((state) => state.addToCart)
  const toggleWishlist = useAurelStore((state) => state.toggleWishlist)
  const isSaved = useAurelStore((state) => state.wishlist.some((item) => item.id === 'aurel-one'))
  const [actionMessage, setActionMessage] = useState('')
  const [exploreMode, setExploreMode] = useState(false)
  const [tourIndex, setTourIndex] = useState<number | null>(null)
  const tourTimer = useRef<number | null>(null)
  const scrollContext = useRef<gsap.Context | null>(null)

  const handleCameraReady = useCallback((camera: PerspectiveCamera) => {
    cameraRef.current = camera
  }, [])

  const setupScrollAnimation = useCallback((group: Group) => {
    if (!sectionRef.current || scrollContext.current) return
    scrollContext.current = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: 'aurel-one-cinematic',
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1550',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      timeline
        .fromTo(group.position, { y: -0.42 }, { y: 0.12, duration: 1, ease: 'none' }, 0)
        .fromTo(group.rotation, { y: -0.38, x: 0.08 }, { y: Math.PI * 2, x: 0.02, duration: 3, ease: 'none' }, 0)
        .fromTo(group.scale, { x: 0.78, y: 0.78, z: 0.78 }, { x: 1.02, y: 1.02, z: 1.02, duration: 1.5, ease: 'none' }, 0)
        .to(group.position, { x: 1.35, duration: 0.8, ease: 'none' }, 2.35)
    }, sectionRef)
  }, [])

  useEffect(() => () => {
    scrollContext.current?.revert()
    scrollContext.current = null
  }, [])

  const focusFeature = useCallback((feature: AurelFeature) => {
    setActiveFeature(feature)
    setExploreMode(true)
    const camera = cameraRef.current
    if (camera) {
      gsap.to(camera.position, {
        x: feature.cameraPosition[0],
        y: feature.cameraPosition[1],
        z: feature.cameraPosition[2],
        duration: 0.85,
        ease: 'power3.out',
        onUpdate: () => camera.lookAt(0, 0, 0),
      })
    }
  }, [])

  const closeFeature = useCallback(() => {
    setActiveFeature(null)
    setTourIndex(null)
    if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
    tourTimer.current = null
    const camera = cameraRef.current
    if (camera) {
      gsap.to(camera.position, {
        x: 0,
        y: 0,
        z: 6,
        duration: 0.8,
        ease: 'power3.inOut',
        onUpdate: () => camera.lookAt(0, 0, 0),
      })
    }
  }, [])

  const startTour = () => {
    if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
    let index = 0
    setTourIndex(index)
    focusFeature(aurelOneFeatures[index])
    tourTimer.current = window.setInterval(() => {
      index += 1
      if (index >= aurelOneFeatures.length) {
        if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
        tourTimer.current = null
        setTourIndex(null)
        setActiveFeature(null)
        const camera = cameraRef.current
        if (camera) gsap.to(camera.position, { x: 0, y: 0, z: 6, duration: 0.8, onUpdate: () => camera.lookAt(0, 0, 0) })
        return
      }
      setTourIndex(index)
      focusFeature(aurelOneFeatures[index])
    }, 4200)
  }

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('aurel-scroll-lock', { detail: Boolean(activeFeature) }))
  }, [activeFeature])

  useLayoutEffect(() => () => {
    if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
  }, [])

  const activeIndex = activeFeature ? aurelOneFeatures.findIndex((feature) => feature.id === activeFeature.id) : -1
  const showPanel = Boolean(activeFeature)

  return (
    <section className="cinematic-section" id="experience" ref={sectionRef} aria-label="Aurel One interactive 3D experience">
      <div className="cinematic-topline">
        <div><span className="cinematic-kicker">THE AUREL EXPERIENCE</span><span className="cinematic-divider" /><span className="cinematic-counter">01 / 06</span></div>
        <span className="cinematic-scroll-hint">SCROLL TO EXPLORE <ArrowDown size={13} /></span>
      </div>
      <div className="cinematic-copy">
        <p className="eyebrow">01 — THE EVERYDAY ICON</p>
        <h2>Aurel <em>One.</em></h2>
        <p>Made for the moments that matter. Explore the details, from the shape of the earcups to the considered controls.</p>
        <span className="cinematic-caption">WIRELESS · OVER-EAR · CONCEPT MODEL</span>
      </div>
      <div className="cinematic-stage">
        <div className="stage-glow" />
        <div className="stage-orbit stage-orbit--a" />
        <div className="stage-orbit stage-orbit--b" />
        <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 6], fov: 36 }} gl={{ antialias: true, alpha: true }}>
          <CameraBridge onReady={handleCameraReady} />
          <ambientLight intensity={1.45} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} />
          <directionalLight position={[-4, 1, -3]} intensity={1.1} color="#b9c9bb" />
          <pointLight position={[0, -2, 4]} intensity={0.45} color="#e7ddc8" />
          <HeadphoneModel groupRef={modelRef} features={aurelOneFeatures} onSelectFeature={focusFeature} activeFeatureId={activeFeature?.id ?? null} onModelReady={setupScrollAnimation} />
          <OrbitControls enabled={exploreMode && !showPanel} enablePan={false} enableZoom={false} rotateSpeed={0.7} />
        </Canvas>
      </div>
      <div className="cinematic-controls">
        <button type="button" className="glass-control" onClick={() => setExploreMode((value) => !value)}><Compass size={15} /> {exploreMode ? 'Exit exploration' : 'Explore features'}</button>
        <button type="button" className="glass-control" onClick={startTour}><RotateCcw size={15} /> Guided feature tour</button>
        <button type="button" className="glass-control" onClick={() => setExploreMode(true)}><span className="rotate-symbol">↻</span> 360° explore</button>
      </div>
      <div className="cinematic-product-actions">
        <button type="button" onClick={() => { addToCart(products[0]); setActionMessage('Aurel One added to your bag') }}><ShoppingBag size={15}/> Add to bag</button>
        <button type="button" className={isSaved ? 'is-saved' : ''} onClick={() => { toggleWishlist(products[0]); setActionMessage(isSaved ? 'Removed from your wishlist' : 'Aurel One saved to your wishlist') }}><Heart size={15} fill={isSaved ? 'currentColor' : 'none'}/> {isSaved ? 'Saved' : 'Save'}</button>
        <Link to="/products">Explore products <ArrowRight size={15}/></Link>
        <span className="cinematic-action-message" aria-live="polite">{actionMessage}</span>
      </div>
      <div className="cinematic-bottomline"><span>DRAG TO ROTATE WHEN EXPLORATION IS ACTIVE</span><span>MODEL 01 / 06 <b>AUREL ONE</b></span></div>

      {showPanel && activeFeature && (
        <div className="feature-panel" role="dialog" aria-modal="true" aria-labelledby="feature-title">
          <div className="feature-panel-top"><span> AUREL ONE / FEATURE {activeFeature.number}</span><button type="button" onClick={closeFeature} aria-label="Close feature panel"><X size={18} /></button></div>
          <span className="feature-panel-label">{activeFeature.label}</span>
          <h3 id="feature-title">{activeFeature.title}</h3>
          <p>{activeFeature.description}</p>
          <div className="feature-benefit"><span>WHY IT MATTERS</span><p>{activeFeature.benefit}</p></div>
          <div className="feature-panel-nav">
            <button type="button" onClick={() => focusFeature(aurelOneFeatures[(activeIndex + aurelOneFeatures.length - 1) % aurelOneFeatures.length])}><ArrowLeft size={15} /> Previous</button>
            <span>{String(activeIndex + 1).padStart(2, '0')} / 05</span>
            <button type="button" onClick={() => focusFeature(aurelOneFeatures[(activeIndex + 1) % aurelOneFeatures.length])}>Next <ArrowRight size={15} /></button>
          </div>
          {tourIndex !== null && <div className="tour-progress"><span style={{ width: `${((tourIndex + 1) / aurelOneFeatures.length) * 100}%` }} /></div>}
        </div>
      )}
    </section>
  )
}
