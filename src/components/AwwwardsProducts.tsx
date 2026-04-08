// Author: Rohan
'use client';

import React from 'react';
import InteractiveSelector from './ui/interactive-selector';
import { motion } from 'framer-motion';

export default function AwwwardsProducts() {
  return (
    <section id="products" className="relative w-full min-h-[120vh] bg-[#000820] py-32 font-sans overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-900 rounded-full blur-[120px] opacity-20 mix-blend-screen" />
         <div className="absolute bottom-[20%] right-[-10%] w-[800px] h-[800px] bg-[#000820] rounded-full blur-[150px] opacity-30 mix-blend-screen" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 h-full flex flex-col justify-center">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-xs font-black tracking-[0.4em] text-[#FF1500] uppercase">Complete Ecosystem</span>
              <div className="w-12 h-px bg-[#FF1500]" />
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-[80px] font-display font-black text-white uppercase tracking-tight leading-[0.9]">
              Compliance<br/>Automation
            </h2>
            <p className="text-lg text-white/60 mt-8 max-w-2xl mx-auto">
              Our modular platform covers every aspect of global trade. Select a module below to literally immerse yourself in its capabilities.
            </p>
          </motion.div>
        </div>

        {/* The New Interactive Component Showcase */}
        <InteractiveSelector />
        
      </div>
    </section>
  );
}
