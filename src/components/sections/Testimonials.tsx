"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Regular Client",
    text: "The absolute pinnacle of luxury. My color has never looked more vibrant, and the level of personalized attention is unmatched anywhere else in the city.",
  },
  {
    id: 2,
    name: "Michael Chang",
    role: "Grooming Client",
    text: "Meticulous tailoring for the modern gentleman. The atmosphere is sophisticated and the results are consistently exceptional.",
  },
  {
    id: 3,
    name: "Emma Stone",
    role: "Bridal Client",
    text: "They architected my dream bridal look perfectly. The styling lasted flawlessly through tears and celebration. A truly transcendent experience.",
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 bg-salon-900 overflow-hidden relative" id="testimonials">
      {/* Editorial background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-24 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-8 h-[1px] bg-gold-dark"></div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
              Perspectives
            </span>
            <div className="w-8 h-[1px] bg-gold-dark"></div>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="relative h-[400px] md:h-[300px] w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, filter: "blur(10px)", scale: 0.9 }}
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col items-center text-center justify-center px-4 md:px-12"
              >
                <div className="mb-12">
                  <span className="text-6xl font-heading text-gold opacity-30 leading-none">"</span>
                </div>
                <p className="text-2xl md:text-4xl text-white font-light leading-relaxed mb-12 max-w-4xl tracking-tight">
                  {testimonials[currentIndex].text}
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-[1px] bg-salon-700 mb-6"></div>
                  <h4 className="font-heading font-medium text-white tracking-widest uppercase text-sm mb-2">{testimonials[currentIndex].name}</h4>
                  <span className="text-gold-dark text-[10px] uppercase tracking-[0.3em] font-medium">{testimonials[currentIndex].role}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-between items-center mt-16 md:mt-24 border-t border-white/10 pt-8">
            <button 
              onClick={prev}
              className="flex items-center gap-4 text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </div>
              <span className="hidden sm:inline">Prev</span>
            </button>
            
            {/* Indicators */}
            <div className="flex gap-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-[1px] transition-all duration-500 ${
                    index === currentIndex ? 'w-12 bg-gold' : 'w-4 bg-white/20'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={next}
              className="flex items-center gap-4 text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors group"
            >
              <span className="hidden sm:inline">Next</span>
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
