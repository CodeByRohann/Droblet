// Author: Rohan
'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Search, Shield, Brain, Map, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full h-screen bg-[#000820] overflow-hidden">
      
      {/* Custom Hero Video Background */}
      <div className="absolute inset-0 z-0 bg-[#000820]">
        <motion.video 
           initial={{ scale: 1.1 }}
           animate={{ scale: 1 }}
           transition={{ duration: 10, ease: "easeOut" }}
           autoPlay
           loop
           muted
           playsInline
           className="w-full h-full object-cover"
        >
           <source src="/hero-video.mp4" type="video/mp4" />
        </motion.video>
        {/* Simple safe gradient overlay to ensure perfect contrast against video */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* GPS Coordinates & Secondary Info (Top Right) */}
      <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute top-32 right-12 hidden lg:flex flex-col items-end text-white/40 font-mono text-[10px] tracking-[0.3em] uppercase z-20"
      >
          <div>LAT 1.2902° N</div>
          <div>LONG 103.8519° E</div>
          <div className="w-12 h-px bg-white/20 mt-4" />
      </motion.div>

      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center pb-20">
          
        {/* Main Centered Title */}
        <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center text-center px-6 mt-16 md:mt-24"
        >
            <h1 className="font-display font-medium text-4xl md:text-6xl lg:text-[5.5rem] tracking-tight text-white leading-[1.1] max-w-5xl drop-shadow-2xl">
              AI Platform for Customs <br className="hidden md:block" /> & Trade Compliance.
            </h1>
            <p className="text-white/90 text-base md:text-xl font-medium mt-6 md:mt-8 max-w-3xl drop-shadow-lg mb-10">
              Droblet.ai transforms compliance into effortless automation — reducing risk, lowering costs, and saving valuable time.
            </p>
            <Link href="/about">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border border-white/20 text-white/80 px-6 py-2.5 rounded-full flex items-center gap-2 font-bold uppercase tracking-widest text-xs hover:bg-white/10 hover:border-white/40 hover:text-white transition-all duration-300"
              >
                Discover Our Story <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </Link>
        </motion.div>

        {/* Bottom Feature Tabs List */}
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute bottom-8 md:bottom-16 left-0 w-full px-6 flex justify-center"
        >
           <div className="flex flex-wrap justify-center gap-6 md:gap-16 max-w-[1600px] w-full">
              {[
                { icon: <Zap className="w-8 h-8 md:w-10 md:h-10 mb-3" />, label: "Automation" },
                { icon: <Search className="w-8 h-8 md:w-10 md:h-10 mb-3" />, label: "Classification" },
                { icon: <Shield className="w-8 h-8 md:w-10 md:h-10 mb-3" />, label: "Compliance" },
                { icon: <Brain className="w-8 h-8 md:w-10 md:h-10 mb-3" />, label: "Intelligence" },
                { icon: <Map className="w-8 h-8 md:w-10 md:h-10 mb-3" />, label: "Logistics Management" }
              ].map((item, i) => (
                 <div key={i} className="flex flex-col items-center text-white cursor-pointer group hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-white/80 group-hover:text-white transition-colors duration-300 drop-shadow-md">
                      {item.icon}
                    </div>
                    <span className="text-xs md:text-[15px] font-bold tracking-wide drop-shadow-md">{item.label}</span>
                 </div>
              ))}
           </div>
        </motion.div>
          
      </div>
    </section>
  );
}
