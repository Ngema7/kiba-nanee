import { hotel, nav } from '../data/site'
import Button from './Button'
export default function Footer() {
  return (
    <footer className="bg-charcoal py-14 text-ivory">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div><p className="font-serif text-2xl">{hotel.name}</p><p className="mt-2 text-sm opacity-70">{hotel.city}<br />{hotel.phoneDisplay}</p></div>
        <nav aria-label="Footer" className="grid grid-cols-2 text-sm">
          {nav.slice(1).map((n) => <a key={n.id} href={`#${n.id}`} className="flex min-h-[44px] items-center">{n.label}</a>)}
        </nav>
        <div><Button href="#contact">Book Your Stay</Button></div>
        <p className="border-t border-white/15 pt-6 text-xs opacity-60 md:col-span-3">© {new Date().getFullYear()} {hotel.name}. Website proposal.</p>
      </div>
    </footer>
  )
}
