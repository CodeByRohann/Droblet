// Author: Rohan
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';
import { DrobletLogo } from './ui/logo';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="absolute top-6 left-0 w-full z-50 px-6">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        
        {/* Premium Droblet Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <DrobletLogo />
        </Link>

        {/* Right Section / Component Pills */}
        <div className="flex items-center gap-2 md:gap-3">
          
          {/* Main Links Container (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 bg-white/20 backdrop-blur-md px-6 py-3 rounded-lg border border-white/10">
            <a href="#how-it-works" className="text-white text-[11px] font-bold tracking-widest uppercase hover:text-white/80 transition-colors">How it works</a>
            <a href="#products" className="text-white text-[11px] font-bold tracking-widest uppercase hover:text-white/80 transition-colors">Products</a>
            <a href="#why" className="text-white text-[11px] font-bold tracking-widest uppercase hover:text-white/80 transition-colors">Why Droblet</a>
            <a href="#solutions" className="text-white text-[11px] font-bold tracking-widest uppercase hover:text-white/80 transition-colors">Solutions</a>
            <a href="#services" className="text-white text-[11px] font-bold tracking-widest uppercase hover:text-white/80 transition-colors">Services</a>
          </nav>

          {/* Search Container */}
          <button className="bg-white/20 backdrop-blur-md p-3 rounded-lg border border-white/10 text-white hover:bg-white/30 transition-colors">
            <Search className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden bg-white/20 backdrop-blur-md p-3 rounded-lg border border-white/10 text-white hover:bg-white/30 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="absolute top-24 left-6 right-6 lg:hidden bg-[var(--color-adf-blue)] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-8 z-[60] flex flex-col gap-6 animate-in fade-in zoom-in duration-300 relative z-50">
           <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-black tracking-[0.2em] uppercase border-b border-white/10 pb-4">How it works</a>
           <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-black tracking-[0.2em] uppercase border-b border-white/10 pb-4">Products</a>
           <a href="#why" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-black tracking-[0.2em] uppercase border-b border-white/10 pb-4">Why Droblet</a>
           <a href="#solutions" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-black tracking-[0.2em] uppercase border-b border-white/10 pb-4">Solutions</a>
           <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-white text-sm font-black tracking-[0.2em] uppercase border-b border-white/10 pb-4">Services</a>
        </div>
      )}
    </header>
  );
}
