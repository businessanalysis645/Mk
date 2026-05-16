import { Compass, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/40 pt-20 pb-10 text-white border-t border-white/5 relative z-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-3 group mb-2">
              <div className="w-10 h-10 border-2 border-brand-gold rotate-45 flex items-center justify-center">
                <span className="-rotate-45 font-serif text-xl font-bold text-brand-gold">DH</span>
              </div>
              <span className="text-xl font-light tracking-[0.3em] uppercase text-white mt-1">
                Desert Horizon
              </span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              We curate the world's most luxurious and exclusive travel experiences, creating unforgettable memories for the discerning traveler.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">About Us</a></li>
              <li><a href="#services" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Our Services</a></li>
              <li><a href="#destinations" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Destinations</a></li>
              <li><a href="#packages" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Exclusive Packages</a></li>
              <li><a href="#testimonials" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Terms & Conditions</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Cancellation Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors text-xs tracking-widest uppercase">Cookie Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-white">Newsletter</h4>
            <p className="text-white/60 text-xs tracking-widest uppercase mb-4">
              Subscribe to receive curated travel inspiration and exclusive offers.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold text-white"
              />
              <button 
                type="submit"
                className="bg-brand-gold text-brand-dark font-bold tracking-widest uppercase text-xs py-3 hover:bg-white transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-[10px] uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Desert Horizon Travel Agency. All rights reserved.
          </p>
          <div className="text-brand-gold font-bold text-[10px] uppercase tracking-widest flex items-center gap-1">
            Member of Virtuoso Travel Network
          </div>
        </div>
      </div>
    </footer>
  );
}
