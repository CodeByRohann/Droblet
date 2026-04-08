// Author: Rohan
'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, Phone, Globe } from 'lucide-react';
import { DrobletLogo } from './ui/logo';

export default function Footer() {
  const footerLinks = [
    {
      title: 'Platform',
      links: ['Solutions Engine', 'Maritime Compliance', 'Security & Infra', 'Integrations API', 'Documentation']
    },
    {
      title: 'Company',
      links: ['About Droblet', 'Careers', 'Press & Media', 'Contact Sales', 'Partners']
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security Statement']
    }
  ];

  return (
    <footer className="w-full bg-[#000820] text-white pt-32 pb-12 font-sans relative overflow-hidden border-t border-white/10">
      
      {/* Dynamic Background Glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[var(--color-adf-red)]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-20 relative z-10 w-full">
        
        {/* Top Massive Branding & Newsletter */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-8 pb-20 border-b border-white/10">
          
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-7xl font-display font-black uppercase tracking-tighter leading-[0.85] mb-6">
              The Future of <br/>
              <span className="text-[var(--color-adf-red)]">Maritime AI.</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl font-medium max-w-lg mb-8">
              Join the elite tier of forward-thinking supply chains. Accelerate your global compliance framework today.
            </p>
            <Link href="/contact">
              <button 
                className="bg-white text-[#000820] hover:bg-[var(--color-adf-red)] hover:text-white transition-colors duration-300 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center gap-3"
                suppressHydrationWarning
              >
                Request a Demo <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>

          <div className="w-full lg:w-1/3 bg-white/5 backdrop-blur-md rounded-3xl p-10 border border-white/10">
            <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-3">
              Intelligence Brief
            </h3>
            <p className="text-white/50 font-medium text-sm mb-8">
              Get the latest insights on autonomous shipping, ICS2 regulations, and ML supply chain tactics delivered directly to your inbox.
            </p>
            <div className="relative w-full flex items-center">
              <input 
                type="email" 
                placeholder="ENTER EMAIL ADDRESS" 
                className="w-full bg-transparent border-b border-white/20 pb-4 outline-none text-white placeholder:text-white/30 font-bold tracking-widest text-xs uppercase focus:border-[var(--color-adf-red)] transition-colors"
                suppressHydrationWarning
              />
              <button 
                className="absolute right-0 bottom-4 text-white hover:text-[var(--color-adf-red)] transition-colors"
                suppressHydrationWarning
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

        {/* Links Grid Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 py-20 border-b border-white/10">
          
          <div className="col-span-2 md:col-span-1 flex flex-col items-start">
            <DrobletLogo className="mb-6 scale-90 -ml-2" />
            <p className="text-white/50 text-xs tracking-widest font-bold max-w-xs leading-relaxed uppercase">
              Global Maritime Headquarters <br/>
              San Francisco, CA<br/>
              London, UK
            </p>
          </div>

          {footerLinks.map((column, idx) => (
             <div key={idx} className="flex flex-col gap-6">
                <h4 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">{column.title}</h4>
                {column.links.map(link => (
                  <Link key={link} href="#" className="text-white/80 hover:text-white hover:translate-x-1 font-medium text-sm transition-all duration-300 w-fit">
                    {link}
                  </Link>
                ))}
             </div>
          ))}
        </div>

        {/* Extreme Bottom Layer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8">
          <p className="text-white/30 text-xs font-bold tracking-widest uppercase">
            © {new Date().getFullYear()} Droblet Intelligence Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-white/30 hover:text-white transition-colors">
               <Mail className="w-5 h-5" />
            </Link>
            <Link href="#" className="text-white/30 hover:text-white transition-colors">
               <Phone className="w-5 h-5" />
            </Link>
            <Link href="#" className="text-white/30 hover:text-white transition-colors">
               <Globe className="w-5 h-5" />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
