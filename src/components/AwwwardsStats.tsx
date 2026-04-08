// Author: Rohan
'use client';
import React from 'react';
import { motion } from 'framer-motion';

export default function AwwwardsStats() {
  const stats = [
    { value: '99%', label: 'Precision in AI Classification' },
    { value: '90s', label: 'End-to-End Clearance Velocity' },
    { value: '150+', label: 'Global Trade Regimes Automated' },
    { value: '10x', label: 'Growth in Operational Throughput' }
  ];

  return (
    <section id="stats" className="w-full bg-[#000820] text-white py-32 px-6 relative z-10 overflow-hidden font-sans border-t border-white/5">
      <div className="max-w-[1600px] mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10"
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center lg:px-8 py-8 lg:py-0 group cursor-default"
            >
              <div className="text-[15vw] lg:text-[8rem] font-display font-black leading-none bg-clip-text text-transparent bg-gradient-to-b from-white to-white/20 group-hover:from-[var(--color-adf-red)] group-hover:to-white/10 transition-all duration-700">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-white/50 group-hover:text-white/90 transition-colors mt-6 max-w-[220px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-[var(--color-adf-red)]/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
}
