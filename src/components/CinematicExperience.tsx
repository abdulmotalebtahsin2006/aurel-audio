import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Compass, Heart, RotateCcw, ShoppingBag, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Group, PerspectiveCamera } from 'three'
import HeadphoneModel from '../scenes/HeadphoneModel'
import { productFeatures, type AurelFeature } from '../data/aurelOneFeatures'
import { products } from '../data/products'
import { useAurelStore } from '../store/cartStore'
import { Link } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

function CameraBridge({ onReady }: { onReady: (camera: PerspectiveCamera) => void }) {
  const { camera } = useThree()
  useLayoutEffect(() => {
    onReady(camera as PerspectiveCamera)
  }, [camera, onReady])
  return null
}

const choreography = [
  { label: 'THE EVERYDAY ICON', caption: 'A considered everyday headphone concept.', move: 'A slow, full rotation and a close look at the earcup form.' },
  { label: 'THE STUDIO ESSENTIAL', caption: 'A focused design concept for attentive listening.', move: 'A measured technical turn that reveals the frame and earcup construction.' },
  { label: 'MADE TO MOVE', caption: 'A lighter, more portable headphone concept.', move: 'A gentle floating movement with a light, weightless turn.' },
  { label: 'FEEL THE MOMENT', caption: 'A bold design concept for immersive entertainment.', move: 'A more expressive rotation with a close look at the outer earcups.' },
  { label: 'INSIDE THE GAME', caption: 'A gaming-focused headphone design concept.', move: 'A forward-facing reveal that brings the microphone detail into view.' },
  { label: 'THE LISTENING ROOM', caption: 'An open-back design concept for dedicated listening.', move: 'A slower final rotation with attention on the open-back inspired detailing.' },
]

export default function CinematicExperience() {
  const sectionRef = useRef<HTMLElement>(null)
  const modelRefs = useRef<Array<Group | null>>(Array.from({ length: products.length }, () => null))
  const studioPartRefs = useRef<{ band: Group | null; leftCup: Group | null; rightCup: Group | null }>({ band: null, leftCup: null, rightCup: null })
  const cameraRef = useRef<PerspectiveCamera | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeFeature, setActiveFeature] = useState<AurelFeature | null>(null)
  const [actionMessage, setActionMessage] = useState('')
  const [exploreMode, setExploreMode] = useState(false)
  const [tourIndex, setTourIndex] = useState<number | null>(null)
  const [modelsReady, setModelsReady] = useState(false)
  const tourTimer = useRef<number | null>(null)
  const scrollContext = useRef<gsap.Context | null>(null)
  const addToCart = useAurelStore((state) => state.addToCart)
  const toggleWishlist = useAurelStore((state) => state.toggleWishlist)
  const activeProduct = products[activeIndex]
  const activeFeatures = productFeatures[activeIndex] ?? productFeatures[0]
  const activeFeatureIndex = activeFeature ? activeFeatures.findIndex((feature) => feature.id === activeFeature.id) : -1
  const isSaved = useAurelStore((state) => state.wishlist.some((item) => item.id === activeProduct.id))

  const handleCameraReady = useCallback((camera: PerspectiveCamera) => {
    cameraRef.current = camera
  }, [])

  const handleModelReady = useCallback((index: number, group: Group) => {
    modelRefs.current[index] = group
    if (modelRefs.current.every(Boolean)) setModelsReady(true)
  }, [])

  const handleStudioPartReady = useCallback((part: 'band' | 'leftCup' | 'rightCup', group: Group) => {
    studioPartRefs.current[part] = group
  }, [])

  useLayoutEffect(() => {
    if (!modelsReady || !sectionRef.current || scrollContext.current) return
    scrollContext.current = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          id: 'aurel-six-model-journey',
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=12000',
          pin: true,
          scrub: 1.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIndex = Math.min(products.length - 1, Math.floor(self.progress * products.length))
            modelRefs.current.forEach((model, index) => {
              if (model) model.visible = index === nextIndex
            })
            setActiveIndex((current) => current === nextIndex ? current : nextIndex)
          },
        },
      })

      const entryPoints: Array<{ x: number; y: number; z: number }> = [
        { x: -9, y: 0, z: 0 },
        { x: 9, y: 1.2, z: 0 },
        { x: -8, y: -5.5, z: 0 },
        { x: 8, y: -5, z: 0 },
        { x: 0, y: 7, z: 0 },
        { x: 9, y: 5, z: 0 },
      ]
      const exitPoints: Array<{ x: number; y: number; z: number }> = [
        { x: 9, y: 1.4, z: 0 },
        { x: -9, y: 1.5, z: 0 },
        { x: 8, y: 5.5, z: 0 },
        { x: -8, y: -5, z: 0 },
        { x: 0, y: -7, z: 0 },
        { x: -9, y: 5, z: 0 },
      ]

      modelRefs.current.forEach((model, index) => {
        if (!model) return
        const start = index * 4.2
        const entry = entryPoints[index]
        const exit = exitPoints[index]
        model.visible = index === 0
        gsap.set(model.position, entry)
        gsap.set(model.rotation, { x: 0.04, y: index % 2 === 0 ? -0.35 : 0.35, z: 0 })
        gsap.set(model.scale, { x: 0.76, y: 0.76, z: 0.76 })

        timeline.fromTo(model.position,
          { ...entry },
          { x: 0, y: index === 2 ? 0.12 : 0, z: 0, duration: 1.05, ease: 'power2.out' }, start)
        timeline.to(model.scale,
          { x: index === 2 ? 0.82 : index === 5 ? 1.02 : 0.96, y: index === 2 ? 0.82 : index === 5 ? 1.02 : 0.96, z: index === 2 ? 0.82 : index === 5 ? 1.02 : 0.96, duration: 0.62, ease: 'power2.out' }, start)
        timeline.to(model.rotation,
          { y: model.rotation.y + Math.PI * 3, x: index === 3 ? 0.2 : 0.02, z: index === 2 ? -0.08 : 0, duration: 2.85, ease: 'none' }, start + 0.72)

        if (index === 1) {
          const { band, leftCup, rightCup } = studioPartRefs.current
          if (band && leftCup && rightCup) {
            timeline.to(band.position, { y: 2.18, duration: 0.72, ease: 'power2.out' }, start + 1.55)
            timeline.to(leftCup.position, { x: -1.72, y: -0.34, z: 0.32, duration: 0.72, ease: 'power2.out' }, start + 1.55)
            timeline.to(rightCup.position, { x: 1.72, y: -0.34, z: 0.32, duration: 0.72, ease: 'power2.out' }, start + 1.55)
            timeline.to(band.position, { y: 0, duration: 0.62, ease: 'power2.inOut' }, start + 2.72)
            timeline.to(leftCup.position, { x: -1.15, y: -0.2, z: 0, duration: 0.62, ease: 'power2.inOut' }, start + 2.72)
            timeline.to(rightCup.position, { x: 1.15, y: -0.2, z: 0, duration: 0.62, ease: 'power2.inOut' }, start + 2.72)
          }
        }

        if (index === 2) {
          timeline.to(model.position, { y: 0.24, duration: 1.1, yoyo: true, repeat: 1, ease: 'sine.inOut' }, start + 0.65)
        }
        if (index === 3) {
          timeline.to(model.scale, { x: 1.04, y: 1.04, z: 1.04, duration: 0.9, yoyo: true, repeat: 1, ease: 'sine.inOut' }, start + 0.85)
        }
        timeline.to(model.position, { ...exit, duration: 0.95, ease: 'power2.in' }, start + 3.25)
      })
    }, sectionRef)

    return () => {
      scrollContext.current?.revert()
      scrollContext.current = null
    }
  }, [modelsReady])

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
      gsap.to(camera.position, { x: 0, y: 0, z: 6, duration: 0.8, ease: 'power3.inOut', onUpdate: () => camera.lookAt(0, 0, 0) })
    }
  }, [])

  const startTour = () => {
    if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
    let index = 0
    setTourIndex(index)
    focusFeature(activeFeatures[index])
    tourTimer.current = window.setInterval(() => {
      index += 1
      if (index >= activeFeatures.length) {
        if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
        tourTimer.current = null
        setTourIndex(null)
        setActiveFeature(null)
        const camera = cameraRef.current
        if (camera) gsap.to(camera.position, { x: 0, y: 0, z: 6, duration: 0.8, onUpdate: () => camera.lookAt(0, 0, 0) })
        return
      }
      setTourIndex(index)
      focusFeature(activeFeatures[index])
    }, 4200)
  }

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('aurel-scroll-lock', { detail: Boolean(activeFeature) }))
  }, [activeFeature])

  useEffect(() => () => {
    if (tourTimer.current !== null) window.clearInterval(tourTimer.current)
  }, [])

  const showPanel = Boolean(activeFeature)

  return (
    <section className="cinematic-section" id="experience" ref={sectionRef} aria-label="Aurel Audio six-model 3D experience">
      <div className="cinematic-topline">
        <div><span className="cinematic-kicker">THE AUREL EXPERIENCE</span><span className="cinematic-divider" /><span className="cinematic-counter">{activeProduct.number} / 06</span></div>
        <span className="cinematic-scroll-hint">SCROLL TO EXPLORE <ArrowDown size={13} /></span>
      </div>

      <div className="cinematic-stage">
        <div className="stage-glow" />
        <div className="stage-orbit stage-orbit--a" />
        <div className="stage-orbit stage-orbit--b" />
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 36 }} gl={{ antialias: true, alpha: true }}>
          <CameraBridge onReady={handleCameraReady} />
          <ambientLight intensity={1.45} />
          <directionalLight position={[4, 5, 5]} intensity={2.2} />
          <directionalLight position={[-4, 1, -3]} intensity={1.1} color="#b9c9bb" />
          <pointLight position={[0, -2, 4]} intensity={0.45} color="#e7ddc8" />
          {products.map((product, index) => (
            <HeadphoneModel
              key={product.id}
              features={activeFeatures}
              onSelectFeature={focusFeature}
              activeFeatureId={activeFeature?.id ?? null}
              onModelReady={handleModelReady}
              onStudioPartReady={handleStudioPartReady}
              modelIndex={index}
              interactive={index === activeIndex && !showPanel}
            />
          ))}
          <OrbitControls enabled={exploreMode && !showPanel} enablePan={false} enableZoom={false} rotateSpeed={0.7} />
        </Canvas>
      </div>

      <div className="cinematic-info-glass" aria-live="polite">
        <div className="cinematic-product-copy">
          <p className="eyebrow">{activeProduct.number} — {choreography[activeIndex].label}</p>
          <h2>{activeProduct.name}<em>.</em></h2>
          <p className="cinematic-description">{activeProduct.description} {choreography[activeIndex].move}</p>
          <span className="cinematic-caption">{activeProduct.category.toUpperCase()} · 3D CONCEPT MODEL</span>
        </div>
        <div className="cinematic-info-actions">
          <div className="cinematic-controls">
            <button type="button" className="glass-control" onClick={() => setExploreMode((value) => !value)}><Compass size={15} /> {exploreMode ? 'Exit exploration' : 'Explore features'}</button>
            <button type="button" className="glass-control" onClick={startTour}><RotateCcw size={15} /> Guided feature tour</button>
            <button type="button" className="glass-control" onClick={() => setExploreMode(true)}><span className="rotate-symbol">↻</span> 360° explore</button>
          </div>
          <div className="cinematic-product-actions">
            <button type="button" onClick={() => { addToCart(activeProduct); setActionMessage(`${activeProduct.name} added to your bag`) }}><ShoppingBag size={15}/> Add to bag</button>
            <button type="button" className={isSaved ? 'is-saved' : ''} onClick={() => { toggleWishlist(activeProduct); setActionMessage(isSaved ? 'Removed from your wishlist' : `${activeProduct.name} saved to your wishlist`) }}><Heart size={15} fill={isSaved ? 'currentColor' : 'none'}/> {isSaved ? 'Saved' : 'Save'}</button>
            <Link to={`/products/${activeProduct.id}`}>View this model <ArrowRight size={15}/></Link>
            <span className="cinematic-action-message" aria-live="polite">{actionMessage}</span>
          </div>
        </div>
      </div>

      <div className="cinematic-bottomline"><span>{modelsReady ? 'SCROLL TO MOVE THROUGH ALL SIX MODELS' : 'PREPARING THE SIX-MODEL SCENE'}</span><span>MODEL {activeProduct.number} / 06 <b>{activeProduct.name.toUpperCase()}</b></span></div>

      {showPanel && activeFeature && (
        <div className="feature-panel" role="dialog" aria-modal="true" aria-labelledby="feature-title">
          <div className="feature-panel-top"><span>{activeProduct.name.toUpperCase()} / FEATURE {activeFeature.number}</span><button type="button" onClick={closeFeature} aria-label="Close feature panel"><X size={18} /></button></div>
          <span className="feature-panel-label">{activeFeature.label}</span>
          <h3 id="feature-title">{activeFeature.title}</h3>
          <p>{activeFeature.description}</p>
          <div className="feature-benefit"><span>WHY IT MATTERS</span><p>{activeFeature.benefit}</p></div>
          <div className="feature-panel-nav">
            <button type="button" onClick={() => focusFeature(activeFeatures[(activeFeatureIndex + activeFeatures.length - 1) % activeFeatures.length])}><ArrowLeft size={15} /> Previous</button>
            <span>{String(activeFeatureIndex + 1).padStart(2, '0')} / {String(activeFeatures.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => focusFeature(activeFeatures[(activeFeatureIndex + 1) % activeFeatures.length])}>Next <ArrowRight size={15} /></button>
          </div>
          {tourIndex !== null && <div className="tour-progress"><span style={{ width: `${((tourIndex + 1) / activeFeatures.length) * 100}%` }} /></div>}
        </div>
      )}
    </section>
  )
}
