"use client";

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';
import Image from 'next/image';

const Contact = () => {
  return (
    <section className="py-32 bg-salon-900 text-white relative border-t border-white/5" id="contact">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
          
          {/* Content Left */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-5/12 pt-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-gold-dark"></div>
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">
                The Sanctuary
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-heading font-light tracking-tight text-white mb-8 leading-[1.1]">
              Visit our <br />
              <span className="font-semibold italic text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold-dark">
                flagship location.
              </span>
            </h2>
            
            <p className="text-white/60 font-light leading-relaxed mb-16 text-lg max-w-sm">
              An architectural masterpiece designed to provide total discretion and absolute relaxation during your transformation.
            </p>

            <div className="space-y-12">
              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:border-gold group-hover:bg-gold/10 transition-colors flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 mb-3 block">Location</h4>
                  <p className="text-white/90 font-light text-lg">123 Luxury Avenue<br />Beverly Hills, CA 90210</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:border-gold group-hover:bg-gold/10 transition-colors flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 mb-3 block">Direct Line</h4>
                  <p className="text-white/90 font-light text-lg">+1 (555) 123-4567<br />+1 (555) 987-6543</p>
                </div>
              </div>

              <div className="flex items-start gap-8 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:border-gold group-hover:bg-gold/10 transition-colors flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 mb-3 block">Operating Hours</h4>
                  <p className="text-white/90 font-light text-lg">Mon-Fri: 9:00 AM - 8:00 PM<br />Sat: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <button className="mt-16 w-full lg:w-auto border border-white/20 text-white px-12 py-5 text-xs tracking-[0.2em] uppercase font-medium hover:bg-white hover:text-salon-900 transition-colors duration-500">
              Get Directions
            </button>
          </motion.div>

          {/* Map/Image Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-7/12 relative aspect-[4/5] md:aspect-auto md:h-auto"
          >
            <div className="absolute inset-0 bg-salon-800">
               <Image 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1774&auto=format&fit=crop"
                  alt="Location"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover grayscale-[60%] opacity-60"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-salon-900 via-salon-900/40 to-transparent"></div>
            </div>
            {/* Floating WhatsApp Action element */}
            <a 
              href="https://wa.me/15551234567" 
              target="_blank" 
              rel="noreferrer"
              className="absolute bottom-12 right-12 z-20 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform duration-500 group"
            >
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-salon-900 group-hover:fill-gold transition-colors">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.098.824z"/>
              </svg>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
