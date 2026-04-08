// Author: Rohan
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const solutions = [
  { 
    id: 'customs',
    title: 'CUSTOMS AGENTS',
    description: 'Empower your brokerage operations with automated entry filing and 99% accuracy on customs documentation.'
  },
  { 
    id: 'importers',
    title: 'IMPORTERS & EXPORTERS',
    description: 'Master global trade lanes with AI-driven HS classification and real-time border clearance velocity.'
  },
  { 
    id: 'traders',
    title: 'TRADERS',
    description: 'Optimize supply chain margins and navigate complex tariff regimes across 150+ international regions.'
  },
  { 
    id: 'postal',
    title: 'POSTAL OPERATORS',
    description: 'Seamlessly integrate ICS2 and simplified declarations into your global logistics and courier networks.'
  },
  { 
    id: 'industries',
    title: 'INDUSTRIES',
    description: 'Enterprise-grade compliance frameworks for manufacturing, aerospace, and high-volume industrial shipping.'
  },
];

export default function AwwwardsSolutions() {
  return (
    <section id="solutions" className="relative w-full min-h-[120vh] py-10 flex flex-col font-sans bg-[#000833]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
          alt="Logistics Operations" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#000820]/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000833] via-[#000833]/10 to-[#000833]/40 opacity-90" />
      </div>

      {/* Huge Title */}
      <div className="relative z-10 text-center px-6 mt-32 md:mt-48 flex-1 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-10">
          <span className="text-xs font-black tracking-[0.4em] text-[#FF1500] uppercase">Tailored Solutions</span>
          <div className="w-20 h-px bg-[#FF1500]" />
        </div>
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-5xl md:text-8xl lg:text-[110px] font-display font-black text-white uppercase tracking-tight leading-[0.9]"
        >
          INDUSTRY-SPECIFIC<br/>COMPLIANCE
        </motion.h2>
      </div>

      {/* Cards row at the bottom */}
      <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 pb-20 mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full">
          {solutions.map((solve, index) => {
            return (
              <motion.div
                key={solve.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="group relative flex flex-col justify-between p-8 h-[340px] rounded-xl bg-[#000820]/40 backdrop-blur-md border border-white/10 hover:bg-[#002080]/60 hover:border-white/30 hover:-translate-y-4 transition-all duration-500 cursor-pointer shadow-2xl overflow-hidden"
              >
                <div className="flex flex-col gap-4 relative z-10 w-full">
                  <h3 className="text-white font-display font-bold text-lg md:text-xl leading-snug tracking-wider uppercase group-hover:-translate-y-1 transition-transform duration-500">
                    {solve.title}
                  </h3>
                  
                  {/* Detailed Description Reveal */}
                  <div className="overflow-hidden">
                     <p className="text-white/80 text-sm font-medium leading-relaxed opacity-0 max-h-0 translate-y-4 group-hover:max-h-40 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                       {solve.description}
                     </p>
                  </div>
                </div>
                
                <div className="mt-auto relative z-10">
                  <div className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white group-hover:bg-[#FF1500] group-hover:border-[#FF1500] transition-colors duration-500">
                    <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
