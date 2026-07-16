import Header from './components/Header'
import Hero from './components/Hero'
import Journey from './components/Journey'
import Offer from './components/Offer'
import Testimonial from './components/Testimonial'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <Journey />
        <Offer />
        <Testimonial />
      </main>
      <Newsletter />
      <Footer />
    </div>
  )
}
