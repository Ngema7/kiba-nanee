import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

// One orchestrated page-load moment + restrained scroll reveals. Content stays visible if JS fails
// because nothing is hidden in CSS; gsap.from() only sets start states at runtime.
export default function useSiteAnimations(rootRef) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-nav]', { opacity: 0, duration: 1, delay: 0.2 })
        gsap.from('[data-hero-img]', { scale: 1.18, duration: 2.4, ease: 'power2.out' })
        gsap.from('[data-hero]', { y: 36, opacity: 0, duration: 1, stagger: 0.14, delay: 0.3, ease: 'power3.out' })
        gsap.utils.toArray('[data-reveal]').forEach((el) =>
          gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true } }))
        gsap.utils.toArray('[data-mask]').forEach((el) =>
          gsap.from(el, { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true } }))
        ScrollTrigger.batch('[data-batch]', { start: 'top 92%', once: true,
          onEnter: (els) => gsap.from(els, { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }) })
      })
      // Parallax on desktop only; nothing is pinned.
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-hero-parallax]', { yPercent: 10, ease: 'none',
          scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } })
      })
    }, rootRef)
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { window.removeEventListener('load', refresh); ctx.revert() }
  }, [rootRef])
}
