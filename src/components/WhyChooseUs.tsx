import { motion } from 'motion/react';
import { ShieldCheck, Gem, Ear, Clock, PlaneTakeoff } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: "Unmatched Safety",
    text: "Your security is paramount. We vet all partners and provide 24/7 on-ground assistance."
  },
  {
    icon: Gem,
    title: "Curated Luxury",
    text: "Access to private estates, VIP airport lounges, and exclusive VIP reservations."
  },
  {
    icon: Ear,
    title: "Bespoke Service",
    text: "Every itinerary is built from scratch, designed to match your unique desires."
  },
  {
    icon: Clock,
    title: "24/7 Concierge",
    text: "A dedicated travel manager available at any hour during your journey."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-transparent text-white overflow-hidden relative z-10">
      {/* Background Graphic */}
      <div className="absolute -top-24 -right-24 text-white/5">
        <PlaneTakeoff className="w-96 h-96 transform rotate-45" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">The Desert Horizon Difference</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight mb-8">
              Why Trust Us With <br /> <span className="italic font-light">Your Journey?</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              We transcend traditional travel planning. By combining insider access with meticulous devotion to detail, we ensure that every moment of your vacation is flawless.
            </p>
            <a href="#contact" className="inline-block px-10 py-4 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black transition-colors duration-300 font-bold tracking-widest uppercase text-xs">
              Speak to an Advisor
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors duration-300"
              >
                <reason.icon className="w-10 h-10 text-brand-gold mb-6" strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-3">{reason.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {reason.text}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
