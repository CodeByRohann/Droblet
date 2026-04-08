// Author: Rohan
import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import Footer from '@/components/Footer';
import AwwwardsStats from '@/components/AwwwardsStats';
import AwwwardsPipeline from '@/components/AwwwardsPipeline';
import AwwwardsProducts from '@/components/AwwwardsProducts';
import AwwwardsWhy from '@/components/AwwwardsWhy';
import AwwwardsSolutions from '@/components/AwwwardsSolutions';
import AwwwardsServices from '@/components/AwwwardsServices';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#000820] flex flex-col font-sans">
      <Navbar />
      
      {/* Kept exclusively identical as per user instruction */}
      <HeroSection />
      
      {/* Scraped Authentic Content Layout Starts Here */}
      <AwwwardsStats />
      <AwwwardsPipeline />
      <AwwwardsProducts />
      <AwwwardsWhy />
      <AwwwardsSolutions />
      <AwwwardsServices />
      
      <Footer />
    </main>
  );
}
