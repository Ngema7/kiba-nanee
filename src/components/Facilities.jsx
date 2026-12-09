import { Wifi, ParkingCircle, Accessibility, Clock } from 'lucide-react'
import { facilities } from '../data/site'
const icons = { wifi: Wifi, parking: ParkingCircle, access: Accessibility, clock: Clock }
export default function Facilities() {
  return (
    <section id="facilities" className="section">
      <div className="wrap">
        <p data-reveal className="label mb-4">Facilities</p>
        <h2 data-reveal>Simple comforts, thoughtfully kept.</h2>
        <ul className="mt-10 grid gap-x-14 sm:grid-cols-2">
          {facilities.map(({ icon, title, text }) => {
            const Icon = icons[icon]
            return (
              <li key={title} data-batch className="flex gap-5 border-t border-charcoal/15 py-7">
                <Icon size={28} strokeWidth={1.3} className="mt-1 shrink-0 text-bronze" aria-hidden="true" />
                <div><h3 className="text-xl">{title}</h3><p className="text-[.95rem] text-charcoal/70">{text}</p></div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
