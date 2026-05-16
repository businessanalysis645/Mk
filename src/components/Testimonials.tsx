import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Eleanor Richards",
    location: "London, UK",
    trip: "Maldives Exclusive Retreat",
    text: "Desert Horizon completely redefined my understanding of luxury. Every detail was meticulously planned, allowing us to simply exist in absolute paradise.",
  },
  {
    name: "James & Sarah Whitman",
    location: "New York, USA",
    trip: "Dubai Anniversary Escape",
    text: "From the private desert camp to the helicopter tour, our anniversary was magical. The attention to detail borders on perfection.",
  },
  {
    name: "Victoria Laurent",
    location: "Paris, France",
    trip: "Bespoke Egypt Exploration",
    text: "A truly transformative journey. The private access to ancient sites and the sheer elegance of our Nile cruise exceeded all expectations.",
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-transparent">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/3"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">Client Voices</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-6">
              Echoes of <br /> <span className="italic font-light">Memories</span>
            </h2>
            <p className="text-white/60 mb-8">
              We measure our success not by the destinations we offer, but by the unforgettable moments we create for our travelers.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map(star => (
                   <span key={star} className="text-brand-gold text-lg">★</span>
                ))}
              </div>
              <span className="text-white font-bold ml-2">4.9/5</span>
              <span className="text-white/40 text-sm">(120+ Reviews)</span>
            </div>
          </motion.div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`bg-[#C5A059]/10 p-8 md:p-10 border border-[#C5A059]/20 flex flex-col justify-between ${index === 2 ? 'sm:col-span-2 sm:w-1/2 sm:mx-auto' : ''}`}
              >
                <div>
                  <div className="flex mb-6 text-brand-gold gap-1 text-sm">
                    {[1, 2, 3, 4, 5].map(star => (
                      <span key={star}>★</span>
                    ))}
                  </div>
                  <p className="text-white/80 italic font-serif leading-relaxed mb-8 text-lg">
                    "{testimonial.text}"
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs uppercase tracking-widest">{testimonial.name}</h4>
                  <p className="text-[10px] text-white/40 tracking-widest uppercase mt-1">
                    {testimonial.trip} — {testimonial.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
