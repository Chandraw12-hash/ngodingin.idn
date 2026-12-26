import Navbar from "./components/Layout/Navbar";
import Hero from "./components/Layout/Hero";
import Portfolio from "./components/sections/Portfolio";
import Services from "./components/sections/Services";
import Pricing from "./components/sections/Pricing";
import Process from "./components/sections/Process";
import Testimonials from "./components/sections/Testimonials";
import About from "./components/sections/About";
import FAQ from "./components/sections/FAQ";
import CtaBand from "./components/sections/CtaBand";
import Footer from "./components/Layout/Footer";
import FloatingWhatsApp from "./components/Layout/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-screen focus:outline-none">
        <Hero />
        <Portfolio />
        <Services />
        <Pricing />
        <Process />
        <Testimonials />
        <About />
        <FAQ />
        <CtaBand />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
