import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const packages = [
  {
    name: "Essential Paris",
    duration: "5 Days / 4 Nights",
    price: "$2,400",
    features: [
      "4-Star Luxury Accommodation",
      "Private Seine River Cruise",
      "Skip-the-line Louvre Access",
      "Gourmet Dining Experience",
    ],
    isPopular: false
  },
  {
    name: "Maldives Escape",
    duration: "7 Days / 6 Nights",
    price: "$5,800",
    features: [
      "Overwater Villa with Pool",
      "Seaplane Transfers",
      "All-Inclusive Dining & Drinks",
      "Private Sunset Yacht Cruise",
      "Complimentary Spa Day"
    ],
    isPopular: true
  },
  {
    name: "Dubai Extravagance",
    duration: "6 Days / 5 Nights",
    price: "$4,200",
    features: [
      "5-Star Downtown Hotel",
      "Private Desert Safari & Camp",
      "Burj Khalifa VIP Access",
      "Helicopter City Tour",
    ],
    isPopular: false
  }
];

export default function Packages() {
  return (
    <section id="packages" className="section-padding bg-transparent">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-8 bg-brand-gold"></span>
            <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">Curated Packages</span>
            <span className="h-px w-8 bg-brand-gold"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Signature <span className="italic font-light">Experiences</span>
          </h2>
          <p className="text-white/60">
            Handpicked itineraries offering the perfect balance of adventure, relaxation, and unparalleled luxury.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto relative z-10">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative p-10 border ${pkg.isPopular ? 'bg-brand-dark border-brand-gold shadow-2xl scale-100 lg:scale-105 z-10' : 'bg-white/5 border-white/10 shadow-lg'} transition-transform duration-300 backdrop-blur-sm`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-black px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-full">
                  Best Value
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-white/10 pb-8">
                <h3 className="text-2xl font-serif text-white mb-2">{pkg.name}</h3>
                <p className="text-sm text-white/50 uppercase tracking-widest mb-6">{pkg.duration}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-sm text-white/50 mb-2">From</span>
                  <span className="text-4xl font-serif text-brand-gold">{pkg.price}</span>
                  <span className="text-sm text-white/50 mb-2">/pp</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-white/70">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 text-sm font-semibold tracking-widest uppercase transition-colors duration-300 ${pkg.isPopular ? 'bg-brand-gold text-black hover:bg-white' : 'border border-white/20 text-white hover:bg-white/10'}`}>
                Book Package
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
