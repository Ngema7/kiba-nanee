# Hotel Kiba Nanee: React + Tailwind + GSAP

## Run
```
npm install
npm run dev      # local preview
npm run build    # production build in /dist
```

## Add real content (src/data/site.js)
- Photos: put files in `public/images/` and set `src: '/images/hero.jpg'` for hero, about, room, discover and gallery items.
  Use portrait-friendly hero photos, resized to about 1600px wide and compressed (WebP/JPEG).
- Map: paste Google Maps "Embed a map" src into `hotel.mapEmbedUrl` once the hotel pin is verified.
- Reviews: add only real, approved reviews to `reviews`.
- Rooms: add verified room details only after the hotel confirms them.

## Structure
- `src/data/` content, `src/components/` UI, `src/hooks/useSiteAnimations.js` all GSAP (matchMedia, context cleanup, reduced-motion).
