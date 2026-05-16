import { motion } from 'motion/react';
import { Plane, Building, Compass, Map, Coffee, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: Compass,
    title: "Luxury Tours",
    description: "Curated experiences focusing on opulence, comfort, and exclusive access to cultural landmarks."
  },
  {
    icon: Map,
    title: "Desert Safari",
    description: "Premium dune experiences featuring private camps, gourmet dining, and guided star gazing."
  },
  {
    icon: Coffee,
    title: "Beach Holidays",
    description: "Relaxing escapes to the world's most pristine, secluded beaches and private island resorts."
  },
  {
    icon: Building,
    title: "Hotel Booking",
    description: "VIP reservations at 5-star properties globally, complete with complimentary upgrades and perks."
  },
  {
    icon: Plane,
    title: "Flight Assistance",
    description: "First-class and private charter flight arrangements with seamless airport-to-hotel transfers."
  },
  {
    icon: ShieldCheck,
    title: "Custom Planning",
    description: "End-to-end bespoke itinerary development tailored exactly to your unique preferences."
  }
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-transparent relative z-10">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-8 bg-brand-gold"></span>
            <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">Our Offerings</span>
            <span className="h-px w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white">
            Unrivaled <span className="italic font-light">Services</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group border border-white/10 p-10 hover:border-brand-gold/50 transition-all duration-500 bg-white/5 disabled:hover:shadow-none"
            >
              <div className="w-16 h-16 rounded-full border border-brand-gold/30 flex items-center justify-center mb-8 group-hover:bg-brand-gold group-hover:border-brand-gold transition-colors duration-500">
                <service.icon className="w-7 h-7 text-brand-gold group-hover:text-black transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-medium text-white mb-4">
                {service.title}
              </h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {service.description}
              </p>
              
              <div className="mt-8 pt-6 border-t border-white/10">
                <a href="#contact" className="text-brand-gold text-xs font-semibold tracking-widest uppercase hover:text-white transition-colors flex items-center gap-2">
                  Learn more &rarr;
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
