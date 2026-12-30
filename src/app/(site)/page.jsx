import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Process from '@/components/Process';
import PricingEngagements from '@/components/PricingEngagements';
import Experience from '@/components/Experience';
import About from '@/components/About';
import CaseStudies from '@/components/CaseStudies';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <Highlights />
      <Experience />
      <About />
      <Projects />
      <CaseStudies />
      <Services />
      <Process />
      <PricingEngagements />
      <Faq />
      <Contact />
    </>
  );
}
