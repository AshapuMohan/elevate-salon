import { Instagram, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-salon-900 text-white/60 pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="space-y-8">
            <span className="text-3xl font-heading font-light tracking-[0.3em] uppercase text-white block">
              E L E V A T E
            </span>
            <p className="font-light leading-relaxed text-sm max-w-xs">
              The pinnacle of luxury styling and transformative beauty in Beverly Hills. 
              Elevating your natural grace with unparalleled artistry.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-salon-900 hover:border-gold transition-all duration-500">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold mb-8 text-white uppercase tracking-[0.2em]">Explore</h4>
            <ul className="space-y-4">
              {['Services', 'Gallery', 'Our Team', 'Exclusive Offers', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-sm font-light hover:text-gold transition-colors tracking-wide flex items-center gap-3 group">
                    <span className="w-4 h-[1px] bg-white/20 group-hover:bg-gold transition-colors"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-semibold mb-8 text-white uppercase tracking-[0.2em]">Contact</h4>
            <ul className="space-y-6 text-sm font-light">
              <li className="flex items-start gap-4 group">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="group-hover:text-white transition-colors">123 Luxury Avenue,<br/>Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-4 group">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="group-hover:text-white transition-colors">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4 group">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <span className="group-hover:text-white transition-colors">concierge@elevatesalon.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs font-semibold mb-8 text-white uppercase tracking-[0.2em]">Hours</h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Mon - Fri</span>
                <span className="text-white">9:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-3">
                <span>Saturday</span>
                <span className="text-white">10:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-gold">Private Appointments Only</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-light tracking-wide">
            &copy; {new Date().getFullYear()} ELEVATE SALON. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-xs font-light tracking-wide uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
