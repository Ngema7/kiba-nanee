import { gallery } from '../data/site'
import Photo from './Photo'
export default function Gallery() {
  return (
    <section id="gallery" className="section bg-beige">
      <div className="wrap">
        <p data-reveal className="label mb-4">Gallery</p>
        <h2 data-reveal>A glimpse of the stay.</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {gallery.map((g) => <div key={g.alt} data-batch className={g.cls}><Photo {...g} className="h-full w-full min-h-[140px]" /></div>)}
        </div>
        <p className="mt-5 text-sm text-charcoal/60">Placeholders until the hotel's own photography is added in src/data/site.js.</p>
      </div>
    </section>
  )
}
