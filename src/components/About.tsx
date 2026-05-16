import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="section-padding bg-brand-sand-dark">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">The Agency</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              Elevating the Art of <br /> <span className="italic font-light">Global Travel</span>
            </h2>
            
            <p className="text-white/60 leading-relaxed text-lg pt-4">
              At Desert Horizon, we believe that travel is more than a destination; it is an immersive experience that transforms the soul. We curate exclusively premium journeys designed for the most discerning travelers.
            </p>
            <p className="text-white/60 leading-relaxed text-lg pb-4">
              With decades of expertise, our travel artisans craft bespoke itineraries that seamlessly blend unparalleled luxury with authentic cultural immersion. From private desert safaris under a canopy of stars to secluded overwater villas in the Maldives, your comfort and wonder are our highest priorities.
            </p>

            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" 
                  alt="Founder" 
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-serif text-xl font-medium text-white">Alexander Sterling</h4>
                  <p className="text-sm text-brand-gold tracking-widest uppercase">Founder & CEO</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* The main image */}
            <div className="relative rounded-t-full overflow-hidden shadow-2xl aspect-[3/4] w-[85%] ml-auto">
              <img 
                src="https://images.unsplash.com/photo-1512453979436-5a50ce8c6d11?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Luxury Hotel" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>
            
            {/* The overlapping smaller image */}
            <div className="absolute bottom-10 left-0 w-3/5 rounded-full overflow-hidden border-8 border-[#050B18] shadow-xl aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Airplane view" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative badge */}
            <div className="absolute top-20 left-10 bg-brand-dark border border-white/10 text-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-2xl z-10 hover:scale-105 transition-transform duration-500">
              <span className="text-3xl font-serif text-brand-gold mb-1">15+</span>
              <span className="text-[10px] tracking-widest uppercase text-center leading-tight">Years<br/>Excellence</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
