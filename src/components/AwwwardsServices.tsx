// Author: Rohan
'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Cpu, Warehouse, FileText, ShieldAlert, Scale, Tag, ArrowLeft, ArrowRight } from 'lucide-react';

const carouselServices = [
  {
    title: 'Integrations & BI Reporting',
    desc: 'Deep ERP integrations and dynamic dashboards delivering real-time visibility into your entire supply chain lifecycle.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    icon: <BarChart3 size={20} className="text-white" />
  },
  {
    title: 'AI & ML Tools',
    desc: 'Predictive classification, anomaly detection, and AI-generated documents embedded directly into your workflow.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    icon: <Cpu size={20} className="text-white" />
  },
  {
    title: 'Customs Management',
    desc: 'End-to-end automation of customs declarations that speeds clearance and significantly reduces manual error margins.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    icon: <Warehouse size={20} className="text-white" />
  },
  {
    title: 'Document Automation',
    desc: 'Intelligent OCR and NLP extract key trade data from invoices, packing lists, and origin certificates automatically.',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
    icon: <FileText size={20} className="text-white" />
  },
  {
    title: 'Compliance Management',
    desc: 'Continuously monitors sanctions, denied-party lists, and trade restrictions to keep operations entirely risk-free.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
    icon: <ShieldAlert size={20} className="text-white" />
  },
  {
    title: 'Customs Rules Engine',
    desc: 'Automatically calculates duties, taxes, and checks restrictions ensuring every shipment follows correct regulatory pathways.',
    image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80',
    icon: <Scale size={20} className="text-white" />
  },
  {
    title: 'Product Classification',
    desc: 'AI-driven HS/HTS code assignment with continuous learning for mathematically accurate and rapid data classification.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
    icon: <Tag size={20} className="text-white" />
  }
];

export default function AwwwardsServices() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (containerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          containerRef.current.scrollBy({ left: 420, behavior: 'smooth' });
        }
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="services" className="w-full bg-[#000820] py-32 font-sans overflow-hidden">
      <div className="max-w-[1600px] mx-auto w-full px-6 md:px-20 mb-16 relative flex justify-center items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once:true }}
          className="text-center"
        >
          <h2 className="text-[10vw] md:text-[5rem] font-display font-black text-white uppercase tracking-tighter leading-[0.9]">
            Solutions <span className="text-[var(--color-adf-red)]">Platform</span>
          </h2>
        </motion.div>

        <div className="hidden md:flex gap-4 absolute right-6 md:right-20 bottom-2">
          <button 
            onClick={scrollLeft} 
            className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/30 group transition-all"
            aria-label="Scroll left"
            suppressHydrationWarning
          >
            <ArrowLeft className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
          </button>
          <button 
            onClick={scrollRight} 
            className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/30 group transition-all"
            aria-label="Scroll right"
            suppressHydrationWarning
          >
            <ArrowRight className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      <div className="relative w-full">
        {/* Carousel Container */}
        <div 
          ref={containerRef}
          className="flex overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pl-6 md:pl-20 pr-6 md:pr-20 gap-6 pb-12 pt-4"
        >
          {carouselServices.map((service, i) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              viewport={{ once: true, margin: "0px -50px" }}
              className="relative shrink-0 snap-center md:snap-start w-[300px] md:w-[380px] aspect-[4/5] rounded-[24px] overflow-hidden group shadow-2xl hover:shadow-[0_20px_50px_rgba(0,8,51,0.25)] transition-shadow duration-500 cursor-grab active:cursor-grabbing"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                style={{ backgroundImage: `url('${service.image}')` }}
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000820]/40 to-[#000820]/95" />
              <div className="absolute inset-0 bg-[var(--color-adf-red)]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 mix-blend-color" />
              
              {/* Glass Icon Box */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.1)] group-hover:bg-white/20 group-hover:border-white/40 transition-all duration-500 transform group-hover:rotate-6">
                {service.icon}
              </div>

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                <h3 className="text-white font-display font-black text-2xl md:text-[28px] leading-tight mb-4">
                  {service.title}
                </h3>
                <p className="text-white/80 font-medium text-sm leading-relaxed line-clamp-3 group-hover:text-white/95 transition-colors">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Mobile controls */}
        <div className="md:hidden flex justify-center gap-6 mt-4 px-6 mb-12">
          <button 
            onClick={scrollLeft} 
            className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center bg-white/5 shadow-sm active:bg-white/10 hover:border-white/40 transition-colors"
            suppressHydrationWarning
          >
            <ArrowLeft className="w-5 h-5 text-white/70" />
          </button>
          <button 
            onClick={scrollRight} 
            className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center bg-white/5 shadow-sm active:bg-white/10 hover:border-white/40 transition-colors"
            suppressHydrationWarning
          >
            <ArrowRight className="w-5 h-5 text-white/70" />
          </button>
        </div>
      </div>
    </section>
  );
}
