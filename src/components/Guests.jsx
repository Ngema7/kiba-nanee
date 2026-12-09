import { reviews } from '../data/site'
export default function Guests() {
  return (
    <section className="section bg-beige">
      <div className="wrap max-w-2xl text-center" data-reveal>
        <p className="label mb-4">Guest experiences</p>
        {reviews.length === 0 ? (
          <>
            <h2>Your words, here.</h2>
            <p className="mt-6 text-charcoal/70">Verified guest reviews appear in this space once the hotel approves them.</p>
          </>
        ) : (
          reviews.map((r) => (
            <figure key={r.name} className="mt-8"><blockquote className="font-serif text-2xl">{r.text}</blockquote>
              <figcaption className="mt-3 text-sm text-charcoal/60">{r.name}{r.source ? `, ${r.source}` : ''}</figcaption></figure>
          ))
        )}
      </div>
    </section>
  )
}
