// All hotel content lives here. Only verified facts are included.
// Photos live in /public/images and are referenced below as '/images/<file name>'.
export const hotel = {
  name: 'Hotel Kiba Nanee',
  short: 'Kiba Nanee',
  city: 'Bhaktapur, Nepal',
  phoneDisplay: '+977 9851406767',
  phoneTel: '+9779851406767',
  whatsapp: '9779851406767',
  // Paste the "Embed a map" src URL from Google Maps for the hotel's verified pin. Leave null until verified.
  mapEmbedUrl: null,
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Hotel+Kiba+Nanee+Bhaktapur+Nepal',
}
export const waLink = (text = 'Hello Hotel Kiba Nanee, I would like to inquire about a stay.') =>
  `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(text)}`

export const nav = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'rooms', label: 'Rooms' },
  { id: 'facilities', label: 'Facilities' }, { id: 'gallery', label: 'Gallery' }, { id: 'contact', label: 'Contact' },
]
export const images = {
  hero: { src: '/images/hero.jpg', alt: 'Hotel Kiba Nanee in Bhaktapur' },
  about: { src: '/images/about.jpg', alt: 'A welcoming space at Hotel Kiba Nanee' },
  room: { src: '/images/room.jpg', alt: 'A guest room at Hotel Kiba Nanee' },
  discover: { src: '/images/discover.jpg', alt: 'Traditional architecture in Bhaktapur' },
}
export const facilities = [
  { icon: 'wifi', title: 'Free Wi-Fi', text: 'Stay connected during your visit.' },
  { icon: 'parking', title: 'Parking', text: 'Parking available for guests.' },
  { icon: 'access', title: 'Accessible Parking', text: 'Accessible parking available.' },
  { icon: 'clock', title: '24-Hour Front Desk', text: 'Someone to help at any hour.' },
]
export const gallery = [
  { src: '/images/gallery-1.jpg', alt: 'Hotel exterior', dark: false, cls: 'row-span-2 aspect-[3/4] md:aspect-auto' },
  { src: '/images/gallery-2.jpg', alt: 'Reception', dark: true, cls: 'aspect-square' },
  { src: '/images/gallery-3.jpg', alt: 'Guest room', dark: false, cls: 'aspect-square' },
  { src: '/images/gallery-4.jpg', alt: 'Common area', dark: true, cls: 'aspect-[4/3]' },
  { src: '/images/gallery-5.jpg', alt: 'Hotel interior details', dark: false, cls: 'aspect-[4/3]' },
  { src: '/images/gallery-6.jpg', alt: 'View of Bhaktapur', dark: true, cls: 'aspect-square' },
]
export const reviews = [] // Add only real, verified guest reviews: { name, text, source }