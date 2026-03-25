"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-salon-900">
      {/* Background Image with Next.js Image component for optimization */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=2022&auto=format&fit=crop"
          alt="Premium luxury salon interior"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-60 mix-blend-luminosity"
        />
        {/* Deep luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-salon-900 via-salon-900/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-salon-900 via-transparent to-transparent opacity-80"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-start mt-24">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-12 h-[1px] bg-gold"></div>
          <span className="text-gold uppercase tracking-[0.4em] text-xs font-light">
            Beverly Hills
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white mb-6 leading-[1.1] max-w-4xl tracking-tight"
        >
          Mastering the art of <br />
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-gold-dark">
            sublime transformation.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl text-white/70 font-light mb-12 max-w-xl leading-relaxed"
        >
          Step into a world of unparalleled artistry. Our master stylists fuse global trends with individualized precision to elevate your natural essence.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <a href="#book" className="bg-gold text-salon-900 px-10 py-4 text-xs tracking-[0.2em] font-medium uppercase transition-all duration-500 hover:bg-gold-light hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] text-center">
            Reserve Appointment
          </a>
          <a href="#services" className="border border-white/20 text-white px-10 py-4 text-xs tracking-[0.2em] font-medium uppercase transition-all duration-500 hover:bg-white hover:text-salon-900 backdrop-blur-sm text-center">
            Discover Services
          </a>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 left-6 md:left-12 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            className="w-full h-1/2 bg-gold absolute top-0"
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>
          Scroll
        </span>
      </motion.div>
    </section>
  );
};

export default Hero;
