// Author: Rohan
'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, Timer, Globe2, Calculator } from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

const drobletTimelineData = [
  {
    id: 1,
    title: "10x Automation Speed",
    date: "Engine Active",
    content: "Stop wasting hours on manual paperwork. Droblet's AI instances drastically accelerate thousands of documents simultaneously.",
    category: "Velocity",
    icon: Timer,
    relatedIds: [2, 4],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "99% Metric Accuracy",
    date: "Live Validating",
    content: "Human error leads to fines. We utilize deeply integrated mathematical models to assign HS codes flawlessly.",
    category: "Precision",
    icon: Activity,
    relatedIds: [1, 3],
    status: "in-progress" as const,
    energy: 99,
  },
  {
    id: 3,
    title: "Automated ICS2",
    date: "Border Sync",
    content: "Secure pre-arrival clearances in Europe instantly without manual intervention via API pipelines.",
    category: "Security",
    icon: ShieldCheck,
    relatedIds: [2, 5],
    status: "completed" as const,
    energy: 85,
  },
  {
    id: 4,
    title: "Global Scale Setup",
    date: "Anywhere",
    content: "Our unified compliance ecosystem spans over 150 regions synchronously.",
    category: "Scale",
    icon: Globe2,
    relatedIds: [1, 5],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 5,
    title: "Overhead Reduction",
    date: "Optimizing",
    content: "Eliminate border penalties and massively cut duty costs across your trade lanes.",
    category: "Efficiency",
    icon: Calculator,
    relatedIds: [3, 4],
    status: "pending" as const,
    energy: 65,
  },
];

export default function AwwwardsWhy() {
  return (
    <section id="why" className="w-full bg-[#000820] py-40 font-sans relative overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* The Master Image Background for the Entire Section */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=2500"
            alt="Global Import Export Hub"
            className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-[#000820]/75" />
         <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#000820] to-transparent" />
         <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#000820] to-transparent" />
      </div>

      <div className="w-full mx-auto relative z-10 flex flex-col items-center justify-center">
         
         {/* Massive Full-Width Requested Radial Orbital Timeline */}
         <div className="w-full relative z-0">
            <RadialOrbitalTimeline 
               timelineData={drobletTimelineData} 
               centerText={
                 <h2 className="text-4xl md:text-6xl font-display font-black text-white uppercase tracking-tighter leading-[0.9]">
                   Why<br/>Droblet?
                 </h2>
               }
            />
         </div>

      </div>
    </section>
  );
}
