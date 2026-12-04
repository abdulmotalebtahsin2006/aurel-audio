import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.85,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const handleScrollLock = (event: Event) => {
      const locked = (event as CustomEvent<boolean>).detail
      if (locked) lenis.stop()
      else lenis.start()
    }
    window.addEventListener('aurel-scroll-lock', handleScrollLock)
    const update = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      window.removeEventListener('aurel-scroll-lock', handleScrollLock)
      gsap.ticker.remove(update)
      lenis.destroy()
    }
  }, [])

  return null
}
