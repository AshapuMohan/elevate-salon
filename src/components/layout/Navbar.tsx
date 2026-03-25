"use client";

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', path: '#services' },
    { name: 'Gallery', path: '#gallery' },
    { name: 'Team', path: '#team' },
    { name: 'Contact', path: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className={`text-2xl font-heading font-light tracking-[0.3em] uppercase ${isScrolled ? 'text-salon-900' : 'text-white'}`}>
              E L E V A T E
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`text-xs tracking-[0.2em] uppercase font-light hover:text-gold transition-colors duration-300 ${
                    isScrolled ? 'text-salon-800' : 'text-white/80'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link 
              href="#book"
              className={`px-8 py-3 text-xs tracking-widest uppercase font-medium transition-all duration-300 border ${
                isScrolled 
                  ? 'bg-salon-900 text-white border-salon-900 hover:bg-gold hover:border-gold hover:text-salon-900' 
                  : 'bg-white/10 text-white border-white/20 backdrop-blur-sm hover:bg-white hover:text-salon-900'
              }`}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`transition-colors duration-300 ${isScrolled ? 'text-salon-900' : 'text-white'}`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 w-full glass-dark border-t border-white/10 mt-2 py-6 px-6 flex flex-col gap-6"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-white/90 hover:text-gold transition-colors font-light tracking-[0.2em] uppercase text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                href="#book"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-gold text-salon-900 px-6 py-4 text-center font-medium text-xs tracking-widest uppercase mt-4"
              >
                Book Appointment
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
