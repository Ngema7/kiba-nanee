import { images } from '../data/site'
import Photo from './Photo'
export default function Discover() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="lg:order-2">
          <p className="label mb-4">Discover Bhaktapur</p>
          <h2>Experience the Charm of Bhaktapur.</h2>
          <p className="mt-6 text-charcoal/70">Bhaktapur is known for its traditional Newari architecture, historic squares and living craft culture. Wander its lanes, then return to a calm, welcoming place to rest.</p>
        </div>
        <div data-mask><Photo {...images.discover} className="aspect-[4/3]" /></div>
      </div>
    </section>
  )
}
