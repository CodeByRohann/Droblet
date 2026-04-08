// Author: Rohan
'use client';
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function AwwwardsPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Smooth scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const steps = [
    { num: '01', title: 'Upload Documents', desc: 'Securely upload PDFs, images, or CSVs. Our Intelligent Document Processing (IDP) instantly reads and extracts critical trade data.' },
    { num: '02', title: 'AI Processing', desc: 'Advanced neural networks validate, clean, and merge fragmented documents into a single source of truth.' },
    { num: '03', title: 'Product Classification', desc: 'Proprietary AI assigns HS codes mathematically with 99% accuracy across global tariff schedules.' },
    { num: '04', title: 'Customs Rules Engine', desc: 'A built-in compliance machine automatically applies thousands of complex global import/export regulations instantly.' },
    { num: '05', title: 'Generate & Submit', desc: 'ICS2, ENS, and NCTS declarations are compiled and officially submitted directly to authorities in ~90 seconds.' },
    { num: '06', title: 'Monitor & Track', desc: 'Oversight shifts to a unified real-time dashboard for proactive shipment management and anomaly detection.' },
    { num: '07', title: 'Integration API', desc: 'Data immediately flows back into your proprietary BI tools and ERP systems via robust, modern, autonomous APIs.' }
  ];

  return (
    <section id="how-it-works" ref={containerRef} className="bg-[#000820] font-sans relative">
      <div className="h-[250vh] w-full relative">
        <div className="sticky top-0 h-screen w-full flex overflow-hidden">
          
          {/* Immersive Dark Background glow that shifts based on scroll */}
          <motion.div 
            style={{ 
              opacity: useTransform(smoothProgress, [0, 0.5, 1], [0.1, 0.4, 0.1]),
              scale: useTransform(smoothProgress, [0, 1], [1, 1.5])
            }}
            className="absolute inset-0 pointer-events-none z-0"
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] rounded-full bg-gradient-radial from-[var(--color-adf-red)] via-transparent to-transparent blur-[150px]" />
          </motion.div>

          <div className="w-full h-full max-w-[1600px] flex items-center mx-auto relative z-10">
             
             {/* Left Text: Masked Reveal based on scroll */}
             <div className="w-1/3 h-full flex flex-col justify-center pl-6 md:pl-0">
               <div>
                 <div className="text-[var(--color-adf-red)] font-black tracking-[0.3em] uppercase text-sm mb-6 flex items-center gap-4">
                     <span className="w-12 h-[2px] bg-[var(--color-adf-red)]" /> The Engine
                 </div>
                 <h2 className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none relative group">
                   <div className="absolute inset-0 text-white/10 select-none">
                     HOW<br/>IT<br/>WORKS
                   </div>
                   <motion.div 
                     style={{ clipPath: useTransform(smoothProgress, [0, 1], ['inset(100% 0 0 0)', 'inset(0% 0 0 0)']) }}
                     className="text-white select-none whitespace-nowrap"
                   >
                     HOW<br/>IT<br/>WORKS
                   </motion.div>
                 </h2>
               </div>
             </div>

             {/* Right Content: Vertical Parallax Cards */}
             <div className="w-2/3 h-full relative">
               <motion.div 
                  className="absolute left-0 top-1/2 w-full flex flex-col gap-12"
                  style={{
                    y: useTransform(smoothProgress, [0, 1], ["0%", "-100%"])
                  }}
               >
                 {/* Invisible spacer to push first item to middle */}
                 <div className="h-[20vh]" />
                 
                 {steps.map((step, i) => {
                    return (
                      <StepCard key={i} step={step} i={i} progress={smoothProgress} total={steps.length} />
                    );
                 })}

                 {/* Invisible spacer to allow scrolling past last item */}
                 <div className="h-[50vh]" />
               </motion.div>
             </div>

          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, i, progress, total }: { step: any, i: number, progress: any, total: number }) {
  // We want the card to be fully opaque and scaled when it is near the vertical center
  const cardProgress = (i + 0.5) / total;
  const distance = useTransform(progress, (v: number) => {
    // how far is scroll progress from this card's ideal center?
    return Math.abs(v - cardProgress) * 5; // multiplier controls spread
  });

  const scale = useTransform(distance, [0, 1], [1, 0.8]);
  const opacity = useTransform(distance, [0, 0.8], [1, 0.2]);
  const blur = useTransform(distance, [0, 1], ['blur(0px)', 'blur(8px)']);

  return (
    <motion.div 
      style={{ scale, opacity, filter: blur }}
      className="w-full max-w-2xl bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-12 relative overflow-hidden group hover:border-white/30 transition-colors"
    >
       <div className="absolute top-0 right-0 p-12">
          <span className="text-8xl font-display font-black text-white/5">{step.num}</span>
       </div>
       <div className="relative z-10">
          <div className="text-[var(--color-adf-red)] font-black text-2xl mb-8 font-display">{step.num}</div>
          <h3 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight mb-6">{step.title}</h3>
          <p className="text-white/60 font-medium text-xl leading-relaxed">{step.desc}</p>
       </div>
       {/* Interactive Hover Glow */}
       <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-adf-red)]/0 via-[var(--color-adf-red)]/0 to-[var(--color-adf-red)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    </motion.div>
  );
}
