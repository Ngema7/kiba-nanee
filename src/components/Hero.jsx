import { images } from '../data/site'
import Photo from './Photo'
import Button from './Button'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory">
      <div data-hero-parallax className="absolute inset-0">
        <div data-hero-img className="absolute inset-0 origin-[50%_60%]">
          <Photo src={images.hero.src} alt={images.hero.alt} dark eager className="h-full w-full" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-charcoal/30" />
      <div className="wrap relative pb-16 pt-32 md:pb-24">
        <p data-hero className="label mb-5 !text-[#d8bd94]">Hotel Kiba Nanee, Bhaktapur</p>
        <h1 data-hero className="max-w-3xl">Your Stay, Your Story, in Bhaktapur.</h1>
        <p data-hero className="mt-6 max-w-md text-[1.05rem] opacity-90">Discover comfort and warm hospitality in the cultural heart of Bhaktapur, Nepal.</p>
        <div data-hero className="mt-9 flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row">
          <Button href="#about" variant="outline">Explore the Hotel</Button>
          <Button href="#contact" arrow>Book Your Stay</Button>
        </div>
      </div>
    </section>
  )
}
