"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

const team = [
  {
    name: "Elena Rodriguez",
    role: "Master Stylist & Colorist",
    image: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?q=80&w=1936&auto=format&fit=crop",
    bio: "With over 15 years of luxury salon experience, Elena specializes in transformative color.",
  },
  {
    name: "Marcus Chen",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1770&auto=format&fit=crop",
    bio: "Marcus brings avant-garde vision and precision cutting techniques to every client.",
  },
  {
    name: "Sophia Sterling",
    role: "Bridal Specialist",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
    bio: "Renowned for flawless bridal makeup and elegant updos that last all night.",
  },
  {
    name: "James Dawson",
    role: "Senior Barber",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
    bio: "Expert in modern men's grooming, fusing classic barbering with contemporary style.",
  }
];

const Team = () => {
  return (
    <section className="py-32 bg-white" id="team">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-24 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-8 h-[1px] bg-salon-400"></div>
            <span className="text-salon-500 uppercase tracking-[0.3em] text-xs font-medium">
              The Visionaries
            </span>
            <div className="w-8 h-[1px] bg-salon-400"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl md:text-6xl font-heading font-light tracking-tight text-salon-900"
          >
            Meet the <span className="font-semibold italic">Experts</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="group cursor-pointer relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-salon-100">
                <Image 
                  src={member.image} 
                  alt={member.name} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover grayscale-[80%] group-hover:grayscale-0 transition-all duration-[1.5s] ease-out group-hover:scale-105"
                />
                
                {/* Decorative Overlay */}
                <div className="absolute inset-0 bg-salon-900/10 group-hover:bg-transparent transition-colors duration-700"></div>
                
                {/* Hover Bio Reveal */}
                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-salon-900 via-salon-900/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                  <p className="text-white/90 text-sm font-light leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
              
              <div className="text-center relative z-10">
                <h3 className="text-2xl font-heading font-medium text-salon-900 mb-2">{member.name}</h3>
                <p className="text-salon-500 text-xs uppercase tracking-[0.2em]">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
