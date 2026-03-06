import Navbar from './Navbar';
import Hero from './Hero';
import Services from './Services';
import Founder from './Founder';
import Portfolio from './Portfolio';
import Contact from './Contact';
import Footer from './Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0F24]">
      <Navbar />
      <Hero />
      <Services />
      <Founder />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}