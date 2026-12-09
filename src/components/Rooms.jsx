import { images, waLink } from '../data/site'
import Photo from './Photo'
import Button from './Button'
export default function Rooms() {
  return (
    <section id="rooms" className="section bg-beige">
      <div className="wrap">
        <p data-reveal className="label mb-4">Rooms and stay</p>
        <h2 data-reveal className="max-w-xl">Rest well in the heart of Bhaktapur.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div data-mask><Photo {...images.room} className="aspect-[4/3] h-full w-full" /></div>
          <div data-reveal className="flex flex-col justify-center bg-white p-7 md:p-10">
            <h3 className="text-2xl">Room details on request</h3>
            <p className="mt-4 text-charcoal/70">Room types, rates and availability are confirmed directly with the hotel, so you always get current information.</p>
            <Button href={waLink('Hello Hotel Kiba Nanee, I would like to check room availability.')} external arrow className="mt-7 self-start">Contact for Availability</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
