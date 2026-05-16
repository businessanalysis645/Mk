/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Destinations from './components/Destinations';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="w-full relative antialiased selection:bg-brand-gold selection:text-brand-blue bg-brand-blue text-brand-text min-h-screen">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-gold rounded-full blur-[150px] opacity-20"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-dark rounded-full blur-[120px] opacity-60"></div>
      </div>

      <div className="relative z-10 box-border border-x border-white/5 mx-auto max-w-[1920px]">
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Services />
          <Destinations />
          <Packages />
          <WhyChooseUs />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
}
