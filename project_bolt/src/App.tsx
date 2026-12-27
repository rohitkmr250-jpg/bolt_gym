import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Programs from '@/components/Programs';
import WhyChooseUs from '@/components/WhyChooseUs';
import About from '@/components/About';
import Services from '@/components/Services';
import Trainers from '@/components/Trainers';
import Gallery from '@/components/Gallery';
import Membership from '@/components/Membership';
import Testimonials from '@/components/Testimonials';
import CtaBanner from '@/components/CtaBanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import McpTest from '@/components/McpTest';

export default function App() {
  const ref = useReveal<HTMLDivElement>();

  if (window.location.pathname.replace(/\/+$/, '') === '/mcp-test') {
    return <McpTest />;
  }

  return (
    <div ref={ref} className="min-h-screen bg-ink-950">
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <WhyChooseUs />
        <About />
        <Services />
        <Trainers />
        <Gallery />
        <Membership />
        <Testimonials />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
