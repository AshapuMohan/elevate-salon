"use client";

import { motion } from 'framer-motion';

const offers = [
  {
    title: "Signature Retreat",
    description: "An immersive full-body massage, deep-cleansing facial, and luxury wash & blowout.",
    originalPrice: "$350",
    price: "$280",
    tag: "Curated Experience"
  },
  {
    title: "Bridal Suite Experience",
    description: "Comprehensive trial run, day-of hair & makeup, champagne service, and luxury touch-up kit.",
    originalPrice: "$800",
    price: "$650",
    tag: "The Ultimate Luxury"
  }
];

const Offers = () => {
  return (
    <section className="py-32 bg-salon-100 relative overflow-hidden" id="offers">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          
          <div className="w-full md:w-1/3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-8 h-[1px] bg-salon-400"></div>
              <span className="text-salon-500 uppercase tracking-[0.3em] text-xs font-medium">
                Exclusive Packages
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl md:text-6xl font-heading font-light tracking-tight text-salon-900 mb-8 leading-[1.1]"
            >
              Curated for <br />
              <span className="font-semibold italic">perfection.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-salon-600 font-light leading-relaxed mb-10 text-lg"
            >
              Indulge in our carefully crafted beauty packages designed to provide a comprehensive luxury experience at an exclusive value.
            </motion.p>
            <a href="#services" className="inline-flex items-center gap-4 text-xs tracking-widest uppercase font-medium text-salon-900 hover:text-gold-dark transition-colors group pb-2">
              <span>View All Offers</span>
              <span className="w-8 h-[1px] bg-salon-900 group-hover:bg-gold-dark transition-colors"></span>
            </a>
          </div>

          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + (index * 0.2), duration: 0.8, ease: "easeOut" }}
                className="bg-white p-10 md:p-12 relative overflow-hidden group border border-transparent shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-700 hover:-translate-y-2"
              >
                <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-10 transition-opacity duration-700">
                  <span className="font-heading italic text-6xl text-gold-dark leading-none">&</span>
                </div>
                <span className="inline-block px-4 py-1.5 bg-salon-50 text-salon-600 text-[10px] uppercase tracking-[0.3em] font-medium mb-8">
                  {offer.tag}
                </span>
                <h3 className="text-3xl font-heading font-light text-salon-900 mb-4">{offer.title}</h3>
                <p className="text-salon-500 font-light text-sm mb-10 leading-relaxed min-h-[60px]">
                  {offer.description}
                </p>
                <div className="flex items-end gap-3 mb-10 pb-10 border-b border-salon-100">
                  <span className="text-4xl font-heading font-medium text-salon-900">{offer.price}</span>
                  <span className="text-lg text-salon-400 line-through mb-1">{offer.originalPrice}</span>
                </div>
                <a href="#book" className="flex items-center justify-between group/link w-full">
                  <span className="text-xs uppercase tracking-widest font-medium text-salon-900 group-hover/link:text-gold-dark transition-colors">Claim Offer</span>
                  <span className="text-xl font-light text-salon-400 group-hover/link:text-gold-dark transition-colors group-hover/link:translate-x-2">&rarr;</span>
                </a>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Offers;
