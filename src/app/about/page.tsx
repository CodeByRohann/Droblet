// Author: Rohan
import React from 'react';
import AboutUsSection from '@/components/AboutUsSection';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us | Droblet AI',
  description: 'Redefining the future of customs & trade compliance.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#000820] flex flex-col font-sans">
      <Navbar />
      <div className="pt-20"> {/* Offset for fix navbar if any */}
        <AboutUsSection />
      </div>
      <Footer />
    </main>
  );
}
