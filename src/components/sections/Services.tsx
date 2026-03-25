"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  {
    title: "Bespoke Cut & Style",
    category: "Architecture",
    description: "Precision cutting techniques tailored entirely to your bone structure and personal aesthetic, finished with a signature blowout.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1887&auto=format&fit=crop",
    price: "From $150"
  },
  {
    title: "Dimensional Color",
    category: "Alchemy",
    description: "Multi-tonal highlights, balayage, and custom color formulations that add depth, movement, and incredible shine to your hair.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2036&auto=format&fit=crop",
    price: "From $250"
  },
  {
    title: "Bridal Artistry",
    category: "Elegance",
    description: "Flawless, camera-ready hair and makeup designed to last through tears of joy and hours of celebration. The ultimate luxury experience.",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1780&auto=format&fit=crop",
    price: "Consultation"
  }
];

const Services = () => {
  return (
    <section className="py-32 bg-salon-50 text-salon-900 relative" id="services">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-8 h-[1px] bg-salon-400"></div>
              <span className="text-salon-500 uppercase tracking-[0.3em] text-xs font-medium">
                Our Capabilities
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl md:text-6xl font-heading font-light tracking-tight leading-[1.1]"
            >
              A curated selection of <br />
              <span className="font-semibold italic">experiential services.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-salon-500 font-light max-w-xs text-sm leading-relaxed pb-2">
              Every appointment is a collaborative journey to reveal your most refined self.
            </p>
          </motion.div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="space-y-32">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className={`flex flex-col gap-12 lg:gap-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center group`}
            >
              {/* Image Section */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-200px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-full lg:w-3/5"
              >
                <div className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden">
                  <Image 
                    src={service.image} 
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                  />
                  {/* Overlay for subtle cinematic feel */}
                  <div className="absolute inset-0 bg-salon-900/10 group-hover:bg-transparent transition-colors duration-1000"></div>
                </div>
              </motion.div>

              {/* Content Section */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-150px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="w-full lg:w-2/5 flex flex-col justify-center"
              >
                <span className="text-gold-dark text-xs uppercase tracking-[0.3em] font-medium mb-6 block">
                  {String(index + 1).padStart(2, '0')} — {service.category}
                </span>
                <h3 className="text-4xl md:text-5xl font-heading font-light text-salon-900 mb-8 leading-tight">
                  {service.title}
                </h3>
                <p className="text-salon-600 font-light leading-relaxed mb-10 text-lg">
                  {service.description}
                </p>
                <div className="flex items-center justify-between border-t border-salon-200 pt-8 mt-auto">
                  <span className="font-heading text-xl text-salon-900">{service.price}</span>
                  <a href="#book" className="group/btn flex items-center gap-4 text-xs uppercase tracking-widest font-medium text-salon-900 hover:text-gold-dark transition-colors">
                    <span>Reserve</span>
                    <span className="w-8 h-[1px] bg-salon-900 group-hover/btn:bg-gold-dark group-hover/btn:w-12 transition-all duration-300"></span>
                  </a>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
