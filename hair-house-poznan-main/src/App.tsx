import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Bento from '@/components/Bento';
import Pricing from '@/components/Pricing';
import Gallery from '@/components/Gallery';
import BeforeAfter from '@/components/BeforeAfter';
import Team from '@/components/Team';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-cream text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Bento />
        <Pricing />
        <Gallery />
        <BeforeAfter />
        <Team />
        <Faq />
        <Contact />
      </main>
    </div>
  );
}

export default App;
