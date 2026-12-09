import { useRef } from 'react'
import useSiteAnimations from './hooks/useSiteAnimations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Rooms from './components/Rooms'
import Facilities from './components/Facilities'
import Gallery from './components/Gallery'
import Discover from './components/Discover'
import Guests from './components/Guests'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MobileBar from './components/MobileBar'

export default function App() {
  const root = useRef(null)
  useSiteAnimations(root)
  return (
    <div ref={root}>
      <Navbar />
      <main><Hero /><About /><Rooms /><Facilities /><Gallery /><Discover /><Guests /><Contact /></main>
      <Footer />
      <MobileBar />
    </div>
  )
}
