import { Phone, MessageCircle } from 'lucide-react'
import { hotel, waLink } from '../data/site'
// Persistent, compact booking bar for phones. Body has matching bottom padding so it never hides content.
export default function MobileBar() {
  const base = 'flex min-h-[48px] flex-1 items-center justify-center gap-2 text-[.9rem] font-medium'
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-charcoal/10 bg-ivory px-3 pt-2 lg:hidden"
      style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom, 0px))' }}>
      <a href={`tel:${hotel.phoneTel}`} className={`${base} border border-charcoal/25`}><Phone size={16} aria-hidden="true" />Call</a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${base} border border-charcoal/25`}><MessageCircle size={16} aria-hidden="true" />WhatsApp</a>
      <a href="#contact" className={`${base} flex-[1.4] bg-bronze text-white`}>Book</a>
    </div>
  )
}
