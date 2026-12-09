import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Menu, X } from 'lucide-react'
import { hotel, nav } from '../data/site'
import Button from './Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active link tracking
  useEffect(() => {
    const ctx = gsap.context(() => {
      nav.forEach(({ id }) => ScrollTrigger.create({ trigger: `#${id}`, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => s.isActive && setActive(id) }))
    })
    return () => ctx.revert()
  }, [])

  // Menu open/close animation
  useEffect(() => {
    const el = menuRef.current
    document.body.style.overflow = open ? 'hidden' : ''
    const ctx = gsap.context(() => {
      if (open) {
        gsap.set(el, { visibility: 'visible' })
        gsap.to(el, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power3.inOut' })
        gsap.fromTo(el.querySelectorAll('[data-item]'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, delay: 0.25, duration: 0.5 })
      } else {
        gsap.to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power3.inOut', onComplete: () => gsap.set(el, { visibility: 'hidden' }) })
      }
    })
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); ctx.revert(); document.body.style.overflow = '' }
  }, [open])

  const go = (e, id) => {
    e.preventDefault(); setOpen(false)
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), open ? 350 : 0)
  }

  return (
    <>
      <header data-nav className={`fixed inset-x-0 top-0 z-50 text-ivory transition-colors duration-300 ${scrolled && !open ? 'bg-charcoal/90 backdrop-blur' : ''}`}
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
          <a href="#home" onClick={(e) => go(e, 'home')} className="relative z-[70] font-serif text-xl tracking-wide">{hotel.short}</a>
          <div className="hidden items-center gap-9 text-[.95rem] lg:flex">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={`transition-colors hover:text-bronze ${active === n.id ? 'text-bronze' : ''}`}>{n.label}</a>
            ))}
            <Button href="#contact" onClick={(e) => go(e, 'contact')} className="!min-h-[44px]">Book Your Stay</Button>
          </div>
          <button type="button" className="relative z-[70] -mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>
      <div id="mobile-menu" ref={menuRef} aria-hidden={!open} className="menu-panel fixed inset-0 z-[60] flex flex-col bg-charcoal px-7 pb-10 text-ivory lg:hidden"
        style={{ paddingTop: 'calc(90px + env(safe-area-inset-top, 0px))' }}>
        {nav.map((n) => (
          <a key={n.id} data-item href={`#${n.id}`} onClick={(e) => go(e, n.id)} tabIndex={open ? 0 : -1}
            className={`flex min-h-[52px] items-center font-serif text-[2rem] ${active === n.id ? 'text-bronze' : ''}`}>{n.label}</a>
        ))}
        <div data-item className="mt-auto">
          <Button href="#contact" onClick={(e) => go(e, 'contact')} className="w-full" tabIndex={open ? 0 : -1}>Book Your Stay</Button>
          <p className="mt-5 text-sm opacity-70">{hotel.city} · {hotel.phoneDisplay}</p>
        </div>
      </div>
    </>
  )
}
