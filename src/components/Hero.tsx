import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542401886-65d6c61db217?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Desert Safari"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/40 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent"></div>
      </div>

      <div className="container-custom relative z-10 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-brand-gold text-xs uppercase tracking-[0.5em] font-semibold mb-4">
            Est. 1998 — Private Concierge
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-white italic font-serif mb-6 drop-shadow-lg">
            Discover Your Next <br />
            <span className="not-italic font-sans font-bold text-5xl md:text-7xl lg:text-8xl block md:mt-2 text-brand-gold">Unforgettable</span>
            <span className="mt-2 block">Journey.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-white/60 max-w-2xl mx-auto text-lg md:text-xl font-light mb-10"
        >
          Experience the pinnacle of luxury travel. From sun-kissed desert dunes to pristine island shores, your bespoke adventure awaits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#destinations"
            className="px-10 py-4 bg-brand-gold text-black flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:bg-white transition-colors duration-300 w-full sm:w-auto justify-center"
          >
            Explore Trips <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#packages"
            className="px-10 py-4 border border-white/20 text-white flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:bg-white/5 transition-colors duration-300 w-full sm:w-auto justify-center backdrop-blur-sm"
          >
            Our Story
          </a>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute -bottom-32 md:-bottom-24 left-0 right-0 hidden md:flex justify-center gap-12"
        >
          <div className="flex items-center gap-3 text-white/80">
            <MapPin className="w-5 h-5 text-brand-gold" />
            <span className="text-sm tracking-wider uppercase font-medium">50+ Destinations</span>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
            <span className="text-sm tracking-wider uppercase font-medium">Luxury Guaranteed</span>
          </div>
          <div className="flex items-center gap-3 text-white/80">
            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
            <span className="text-sm tracking-wider uppercase font-medium">Bespoke Planning</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
