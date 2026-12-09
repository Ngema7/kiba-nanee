import { useState } from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import { hotel, waLink } from '../data/site'
import Button from './Button'

const today = new Date().toISOString().split('T')[0]
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', checkIn: '', checkOut: '', guests: 2 })
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }))
  const submit = (e) => {
    e.preventDefault()
    const msg = `Hello Hotel Kiba Nanee, I would like to inquire about a stay.\nName: ${f.name}\nEmail: ${f.email}\nCheck-in: ${f.checkIn}\nCheck-out: ${f.checkOut}\nGuests: ${f.guests}`
    window.open(waLink(msg), '_blank', 'noopener')
  }
  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <p className="label mb-4">Contact and reservations</p>
          <h2>Plan your stay.</h2>
          <address className="mt-6 not-italic text-charcoal/70">
            <span className="block font-serif text-xl text-charcoal">{hotel.name}</span>{hotel.city}<br />{hotel.phoneDisplay}
          </address>
          <div className="mt-7 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row">
            <Button href={`tel:${hotel.phoneTel}`}><Phone size={18} aria-hidden="true" />Call now</Button>
            <Button href={waLink()} external variant="outline"><MessageCircle size={18} aria-hidden="true" />WhatsApp</Button>
          </div>
          {hotel.mapEmbedUrl ? (
            <iframe title="Hotel Kiba Nanee on Google Maps" src={hotel.mapEmbedUrl} loading="lazy" className="mt-8 h-64 w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            <a href={hotel.mapsLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[44px] items-center text-bronze underline underline-offset-4">Open in Google Maps</a>
          )}
        </div>
        <form onSubmit={submit} data-reveal className="grid grid-cols-2 content-start gap-x-5 gap-y-6">
          <p className="col-span-2 text-sm text-charcoal/70">This form sends an inquiry through WhatsApp. It is not a confirmed reservation; the hotel will reply to confirm.</p>
          <div><label htmlFor="ci" className="text-sm text-charcoal/60">Check-in</label><input id="ci" type="date" min={today} required className="field" value={f.checkIn} onChange={set('checkIn')} /></div>
          <div><label htmlFor="co" className="text-sm text-charcoal/60">Check-out</label><input id="co" type="date" min={f.checkIn || today} required className="field" value={f.checkOut} onChange={set('checkOut')} /></div>
          <div className="col-span-2"><label htmlFor="gu" className="text-sm text-charcoal/60">Guests</label><input id="gu" type="number" min="1" max="20" required className="field" value={f.guests} onChange={set('guests')} /></div>
          <div className="col-span-2"><label htmlFor="nm" className="text-sm text-charcoal/60">Name</label><input id="nm" autoComplete="name" required className="field" value={f.name} onChange={set('name')} /></div>
          <div className="col-span-2"><label htmlFor="em" className="text-sm text-charcoal/60">Email</label><input id="em" type="email" autoComplete="email" required className="field" value={f.email} onChange={set('email')} /></div>
          <button type="submit" className="col-span-2 min-h-[52px] bg-bronze font-medium text-white transition-colors hover:bg-[#8c6c44]">Send inquiry</button>
        </form>
      </div>
    </section>
  )
}
