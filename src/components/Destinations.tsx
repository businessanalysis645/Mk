import { motion } from 'motion/react';

const destinations = [
  {
    name: "Dubai",
    region: "Middle East",
    image: "https://images.unsplash.com/photo-1512453979436-5a50ce8c6d11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    cols: "md:col-span-2 md:row-span-2",
  },
  {
    name: "Maldives",
    region: "South Asia",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    cols: "md:col-span-1 md:row-span-1",
  },
  {
    name: "Paris",
    region: "Europe",
    image: "https://images.unsplash.com/photo-1502602898657-3e9076f62615?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    cols: "md:col-span-1 md:row-span-1",
  },
  {
    name: "Egypt",
    region: "North Africa",
    image: "https://images.unsplash.com/photo-1539667468225-eebb663053e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    cols: "md:col-span-1 md:row-span-1",
  },
  {
    name: "Cappadocia",
    region: "Turkey",
    image: "https://images.unsplash.com/photo-1519981593452-666cf05569a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    cols: "md:col-span-1 md:row-span-1",
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="section-padding bg-transparent text-white relative z-10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-8 bg-brand-gold"></span>
              <span className="text-brand-gold font-medium tracking-widest uppercase text-xs">Iconic Locations</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif">
              Wander The <span className="italic font-light">Extraordinary</span>
            </h2>
          </div>
          <div>
            <a href="#contact" className="px-10 py-4 border border-white/20 hover:bg-white/5 transition-colors duration-300 tracking-widest uppercase text-xs font-semibold">
              View All Destinations
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:auto-rows-[300px]">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer border border-white/10 ${dest.cols}`}
            >
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {dest.region}
                </span>
                <h3 className="text-3xl font-serif text-white">{dest.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
