import { images } from '../data/site'
import Photo from './Photo'
export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div data-mask><Photo {...images.about} className="aspect-[4/5]" /></div>
        <div data-reveal>
          <p className="label mb-4">Welcome</p>
          <h2>A Place to Feel at Home.</h2>
          <p className="mt-6 text-charcoal/70">Hotel Kiba Nanee welcomes guests to Bhaktapur with warm hospitality and a comfortable stay, a simple base for experiencing this part of Nepal.</p>
          <p className="mt-4 text-charcoal/70">Have a question or want to plan your visit? Call or message the team directly. Inquiries are easy to send, and the hotel replies to confirm the details.</p>
          <a href="#contact" className="mt-6 inline-flex min-h-[44px] items-center text-bronze underline underline-offset-4">Send an inquiry</a>
        </div>
      </div>
    </section>
  )
}
