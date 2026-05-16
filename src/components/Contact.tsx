import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-transparent">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 min-h-[600px]">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-12 bg-brand-gold"></span>
              <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">Get In Touch</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight mb-8">
              Begin Your <br /> <span className="italic font-light">Next Chapter</span>
            </h2>
            <p className="text-white/60 mb-12 text-lg">
              Contact our expert travel advisors to start designing your bespoke itinerary.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-brand-gold shrink-0 bg-[#C5A059]/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-white mb-1">Call Us</h4>
                  <p className="text-white/60">+1 (800) 123-4567</p>
                  <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest">Mon-Sat, 9am-6pm EST</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-brand-gold shrink-0 bg-[#C5A059]/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-white mb-1">Email Us</h4>
                  <p className="text-white/60">concierge@deserthorizon.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-brand-gold shrink-0 bg-[#C5A059]/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-white mb-1">Headquarters</h4>
                  <p className="text-white/60">Level 42, The Opus Tower<br />Business Bay, Dubai, UAE</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-[#C5A059]/10 p-8 md:p-12 border border-[#C5A059]/20 relative"
          >
            <h3 className="text-2xl font-serif text-white mb-6">Inquire About a Journey</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold tracking-widest uppercase text-white/50 mb-2">First Name</label>
                  <input type="text" className="w-full border-b border-white/20 text-white py-2 focus:outline-none focus:border-brand-gold bg-transparent transition-colors placeholder:text-white/20" placeholder="John" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold tracking-widest uppercase text-white/50 mb-2">Last Name</label>
                  <input type="text" className="w-full border-b border-white/20 text-white py-2 focus:outline-none focus:border-brand-gold bg-transparent transition-colors placeholder:text-white/20" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold tracking-widest uppercase text-white/50 mb-2">Email Address</label>
                <input type="email" className="w-full border-b border-white/20 text-white py-2 focus:outline-none focus:border-brand-gold bg-transparent transition-colors placeholder:text-white/20" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-[10px] font-bold tracking-widest uppercase text-white/50 mb-2">Desired Destination (Optional)</label>
                <input type="text" className="w-full border-b border-white/20 text-white py-2 focus:outline-none focus:border-brand-gold bg-transparent transition-colors placeholder:text-white/20" placeholder="e.g. Dubai, Maldives..." />
              </div>

              <div>
                <label className="block text-[10px] font-bold tracking-widest uppercase text-white/50 mb-2">Message</label>
                <textarea rows={4} className="w-full border-b border-white/20 text-white py-2 focus:outline-none focus:border-brand-gold bg-transparent transition-colors resize-none placeholder:text-white/20" placeholder="Tell us about your dream trip..."></textarea>
              </div>

              <div className="pt-4 flex flex-col gap-4">
                <button type="submit" className="w-full bg-brand-gold text-black py-4 font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 hover:bg-white transition-colors duration-300">
                  Send Inquiry <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
