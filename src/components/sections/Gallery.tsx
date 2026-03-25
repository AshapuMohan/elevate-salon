"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

const transformations = [
  {
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=1780&auto=format&fit=crop",
    title: "Vivid Balayage",
    category: "Color Artistry"
  },
  {
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1769&auto=format&fit=crop",
    title: "Textured Bob",
    category: "Precision Cut"
  },
  {
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1887&auto=format&fit=crop",
    title: "Bridal Elegance",
    category: "Makeup & Style"
  },
  {
    image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1769&auto=format&fit=crop",
    title: "Platinum Blonde",
    category: "Color Transformation"
  },
  {
    image: "https://images.unsplash.com/photo-1501699169021-3759ee435d66?q=80&w=1778&auto=format&fit=crop",
    title: "Sleek Blowout",
    category: "Signature Styling"
  },
  {
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1780&auto=format&fit=crop",
    title: "Deep Conditioning",
    category: "Luxury Spa"
  }
];

const Gallery = () => {
  return (
    <section className="py-32 bg-salon-900 border-t border-white/5 text-salon-50" id="gallery">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-8 h-[1px] bg-gold-dark"></div>
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
                The Portfolio
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl md:text-6xl font-heading font-light tracking-tight leading-[1.1]"
            >
              A showcase of <br />
              <span className="font-semibold italic text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold-dark">
                unrivaled artistry.
              </span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a href="#" className="group flex items-center gap-3 text-xs tracking-widest uppercase font-medium hover:text-gold transition-colors pb-2">
              <span>View Instagram</span>
              <span className="w-6 h-[1px] bg-white group-hover:bg-gold transition-colors"></span>
            </a>
          </motion.div>
        </div>

        {/* Masonry Grid Alternative using Flex/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transformations.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative aspect-[3/4] overflow-hidden bg-salon-800"
            >
              <Image 
                src={item.image} 
                alt={item.title} 
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-salon-900 via-salon-900/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-700"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                <span className="text-gold-light text-[10px] uppercase tracking-[0.3em] block mb-3 font-medium">{item.category}</span>
                <h3 className="text-3xl font-heading font-light text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
