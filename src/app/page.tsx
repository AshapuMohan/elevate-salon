import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Gallery from '../components/sections/Gallery';
import Team from '../components/sections/Team';
import Offers from '../components/sections/Offers';
import Testimonials from '../components/sections/Testimonials';
import Booking from '../components/sections/Booking';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Offers />
      <Gallery />
      <Team />
      <Testimonials />
      <Booking />
      <Contact />
    </>
  );
}
