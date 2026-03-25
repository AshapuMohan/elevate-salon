"use client";

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useBookingStore } from '../../store/useBookingStore';
import Image from 'next/image';
import * as htmlToImage from 'html-to-image';
import { Download, CheckCircle2 } from 'lucide-react';

const servicesList = [
  "Bespoke Cut & Style",
  "Dimensional Color",
  "Luxury Spa & Facial",
  "Bridal Artistry",
  "Gentlemen's Tailored Grooming",
  "Signature Hair Treatments"
];

const timeSlots = [
  "09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM",
  "03:00 PM", "04:30 PM", "06:00 PM"
];

const Booking = () => {
  const { 
    service, date, time, name, phone, 
    isSubmitting, isSuccess, bookingData, setField, submitBooking, resetForm 
  } = useBookingStore();

  const ticketRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitBooking();
  };

  const downloadTicket = async () => {
    if (!ticketRef.current) return;
    try {
      setDownloading(true);
      const dataUrl = await htmlToImage.toPng(ticketRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: '#0a0a0a',
      });
      const link = document.createElement('a');
      link.download = `Elevate-Reservation-${bookingData?.id.substring(0, 6) || 'Ticket'}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download ticket', err);
    } finally {
      setDownloading(false);
    }
  };

  const isFormValid = name && phone && service && date && time;

  return (
    <section className="py-32 relative overflow-hidden bg-white" id="book">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-stretch">
          
          {/* Left Side: Editorial Image & Content */}
          <div className="w-full lg:w-5/12 relative flex flex-col justify-between">
            <div className="mb-16">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="w-8 h-[1px] bg-salon-400"></div>
                <span className="text-salon-500 uppercase tracking-[0.3em] text-xs font-medium">
                  Reservations
                </span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="text-4xl md:text-5xl font-heading font-light tracking-tight text-salon-900 mb-8 leading-[1.1]"
              >
                Secure your <br />
                <span className="font-semibold italic">experience.</span>
              </motion.h2>
              <p className="text-salon-600 font-light leading-relaxed max-w-xs text-lg">
                Reservations are highly recommended to ensure our artists can dedicate their full attention to your transformation.
              </p>
            </div>

            <div className="relative aspect-[3/4] w-full mt-auto hidden lg:block overflow-hidden bg-salon-100">
               <Image 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1769&auto=format&fit=crop"
                  alt="Booking Atmosphere"
                  fill
                  sizes="(max-width: 1024px) 0vw, 40vw"
                  className="object-cover grayscale-[40%]"
               />
               <div className="absolute inset-0 bg-salon-900/10"></div>
            </div>
          </div>

          {/* Right Side: High-End Form or Success Ticket */}
          <div className="w-full lg:w-7/12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-salon-50 p-8 md:p-16 border border-salon-200"
            >
              {isSuccess && bookingData ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center w-full"
                >
                  <div className="flex items-center gap-3 mb-10 text-salon-900">
                    <CheckCircle2 className="w-6 h-6 text-gold-dark" />
                    <span className="uppercase tracking-widest text-xs font-medium">Reservation Confirmed</span>
                  </div>

                  {/* downloadable Ticket Element */}
                  <div 
                    ref={ticketRef} 
                    className="w-full max-w-md bg-salon-900 text-white p-10 relative overflow-hidden border border-white/10 shadow-2xl"
                  >
                    {/* Decorative Ticket Elements */}
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <span className="font-heading italic text-8xl text-gold-dark leading-none">E</span>
                    </div>
                    <div className="absolute -left-4 top-1/2 w-8 h-8 rounded-full bg-salon-50 -translate-y-1/2 shadow-inner"></div>
                    <div className="absolute -right-4 top-1/2 w-8 h-8 rounded-full bg-salon-50 -translate-y-1/2 shadow-inner"></div>
                    <div className="absolute left-8 right-8 top-1/2 border-t border-dashed border-white/20 -translate-y-1/2"></div>
                    
                    <div className="text-center mb-12">
                      <h3 className="text-xl font-heading font-light tracking-[0.3em] uppercase mb-2">ELEVATE</h3>
                      <p className="text-gold-light text-[10px] uppercase tracking-[0.4em] font-medium">Guest Pass</p>
                    </div>

                    <div className="space-y-6 relative z-10">
                      <div>
                        <span className="text-white/40 text-[9px] uppercase tracking-[0.2em] block mb-1">Guest</span>
                        <div className="font-heading text-xl font-light">{bookingData.name}</div>
                      </div>
                      <div>
                        <span className="text-white/40 text-[9px] uppercase tracking-[0.2em] block mb-1">Experience</span>
                        <div className="font-light text-sm">{bookingData.service}</div>
                      </div>
                    </div>

                    <div className="mt-16 pt-8 flex justify-between items-end relative z-10">
                      <div>
                        <span className="text-white/40 text-[9px] uppercase tracking-[0.2em] block mb-1">Date & Time</span>
                        <div className="font-light text-sm">{bookingData.date} • {bookingData.time}</div>
                      </div>
                      <div className="text-right">
                        <span className="text-white/40 text-[9px] uppercase tracking-[0.2em] block mb-1">Identifier</span>
                        <div className="font-mono text-xs tracking-widest text-gold-dark uppercase">{bookingData.id.split('-')[0]}</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-12 w-full max-w-md">
                    <button 
                      onClick={downloadTicket}
                      disabled={downloading}
                      className="flex-1 flex items-center justify-center gap-3 bg-gold text-salon-900 py-4 text-xs tracking-[0.2em] font-medium uppercase hover:bg-gold-light transition-colors duration-300 disabled:opacity-50"
                    >
                      <Download className="w-4 h-4" />
                      {downloading ? 'Saving...' : 'Save Ticket'}
                    </button>
                    <button 
                      onClick={resetForm}
                      className="flex-1 py-4 text-xs tracking-[0.2em] font-medium uppercase border border-salon-300 text-salon-900 hover:border-salon-900 hover:bg-salon-900 hover:text-white transition-colors duration-300"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4 group">
                      <label className="text-[10px] font-medium uppercase tracking-[0.2em] text-salon-500 group-focus-within:text-gold-dark transition-colors">Client Name</label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setField('name', e.target.value)}
                        className="w-full bg-transparent border-b border-salon-300 text-salon-900 pb-3 focus:outline-none focus:border-gold-dark transition-colors font-light text-xl"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="space-y-4 group">
                      <label className="text-[10px] font-medium uppercase tracking-[0.2em] text-salon-500 group-focus-within:text-gold-dark transition-colors">Mobile Contact</label>
                      <input 
                        type="tel" 
                        value={phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        className="w-full bg-transparent border-b border-salon-300 text-salon-900 pb-3 focus:outline-none focus:border-gold-dark transition-colors font-light text-xl"
                        placeholder="+1 (555)"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-4 group">
                    <label className="text-[10px] font-medium uppercase tracking-[0.2em] text-salon-500 group-focus-within:text-gold-dark transition-colors">Service Selection</label>
                    <select 
                      value={service}
                      onChange={(e) => setField('service', e.target.value)}
                      className="w-full bg-transparent border-b border-salon-300 text-salon-900 pb-3 focus:outline-none focus:border-gold-dark transition-colors appearance-none font-light text-xl"
                      required
                    >
                      <option value="" disabled>Select your experience</option>
                      {servicesList.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-12 pt-4">
                    <div className="space-y-4 group">
                      <label className="text-[10px] font-medium uppercase tracking-[0.2em] text-salon-500 group-focus-within:text-gold-dark transition-colors">Select Date</label>
                      <input 
                        type="date" 
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setField('date', e.target.value)}
                        className="w-full bg-transparent border-b border-salon-300 text-salon-900 pb-3 focus:outline-none focus:border-gold-dark transition-colors font-light text-xl"
                        required
                      />
                    </div>

                    <div className="space-y-6">
                      <label className="text-[10px] font-medium uppercase tracking-[0.2em] text-salon-500">Available Times</label>
                      <div className="flex flex-wrap gap-4">
                        {timeSlots.map(t => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setField('time', t)}
                            className={`px-6 py-3 text-xs tracking-widest uppercase transition-all duration-300 ${
                              time === t 
                                ? 'bg-salon-900 text-white' 
                                : 'bg-transparent border border-salon-300 text-salon-600 hover:border-salon-900 hover:text-salon-900 font-medium'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-8">
                    <button 
                      type="submit" 
                      disabled={!isFormValid || isSubmitting}
                      className={`w-full py-5 text-xs tracking-[0.2em] uppercase transition-all duration-500 flex items-center justify-center gap-4 ${
                        isFormValid && !isSubmitting
                          ? 'bg-salon-900 text-white hover:bg-gold hover:text-salon-900 cursor-pointer'
                          : 'bg-salon-200 text-salon-400 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting ? 'Processing Document...' : 'Confirm Reservation'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Booking;
