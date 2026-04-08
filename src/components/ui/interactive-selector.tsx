// Author: Rohan
'use client';

import React, { useState, useEffect } from 'react';
import { FileSearch, Anchor, Tag, Truck, ShieldCheck, Leaf, Hash, Calculator, UserX, Ban } from 'lucide-react';

const InteractiveSelector = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const options = [
    {
      title: "Intelligent Document Processing",
      description: "Extract global trade data instantly",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
      icon: <FileSearch size={24} className="text-white" />,
      features: [
        "Instant OCR extraction in 50+ languages",
        "Validates against 30,000+ global trade rules",
        "Direct API integration with existing ERPs"
      ]
    },
    {
      title: "ICS2 - Import Control System 2",
      description: "AI bulk filing for European border protocols",
      image: "https://images.unsplash.com/photo-1551522435-a13afa10f103?auto=format&fit=crop&w=1000&q=80",
      icon: <Anchor size={24} className="text-white" />,
      features: [
        "Automated ENS generation at scale",
        "Multi-country regulatory compliance",
        "Real-time customs notification tracking"
      ]
    },
    {
      title: "AI Product Classification",
      description: "Assign HS codes automatically using ML",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80",
      icon: <Tag size={24} className="text-white" />,
      features: [
        "Proprietary ML trained on tariff schedules",
        "Mathematically verified 99% accuracy",
        "Explanatory logic for auditor transparency"
      ]
    },
    {
      title: "Smart Transit Declarations",
      description: "Automate cross-border land transportation",
      image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80",
      icon: <Truck size={24} className="text-white" />,
      features: [
        "NCTS phase 5 seamless integration",
        "Automated T1/T2 transit document creation",
        "Guarantee amount calculation & blocking"
      ]
    },
    {
      title: "Safety & Security & ICS2",
      description: "Pre-arrival validation checks and ENS generation",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80",
      icon: <ShieldCheck size={24} className="text-white" />,
      features: [
        "Proactive multi-layer risk assessment",
        "Instant blocking of flagged shipments",
        "Compliance with latest global standards"
      ]
    },
    {
      title: "Carbon Border Adjustment",
      description: "Forecasting and reporting of carbon emissions",
      image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=80",
      icon: <Leaf size={24} className="text-white" />,
      features: [
        "Automated emission footprint calculation",
        "CBAM quarterly reporting generation",
        "Supplier specific data mapping tools"
      ]
    },
    {
      title: "Smart Tariff Classification",
      description: "Predictive duty optimization and mapping",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1000&q=80",
      icon: <Hash size={24} className="text-white" />,
      features: [
        "Identifies lowest possible legal duty rates",
        "Maps complex free trade agreements (FTAs)",
        "Dynamic updates on global trade wars"
      ]
    },
    {
      title: "Landed Cost Calculator",
      description: "Calculate total logistics duties instantly",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80",
      icon: <Calculator size={24} className="text-white" />,
      features: [
        "Real-time API duty & tax estimation",
        "Includes insurance, freight, and surcharge",
        "Granular break-down computing per SKU"
      ]
    },
    {
      title: "Denied Parties Screening",
      description: "Vendor list background validation",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1000&q=80",
      icon: <UserX size={24} className="text-white" />,
      features: [
        "Scans 150+ global sanctions lists",
        "Fuzzy matching prevents false positives",
        "Continuous monitoring of supplier changes"
      ]
    },
    {
      title: "Restricted Goods Screening",
      description: "Instantly identify restricted goods early",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
      icon: <Ban size={24} className="text-white" />,
      features: [
        "Automatic dual-use goods detection",
        "License requirement flag mechanisms",
        "Embargo and quota threshold alerts"
      ]
    }
  ];

  const handleOptionClick = (index: number) => {
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-[90vh] bg-transparent font-sans text-white w-full"> 
      {/* Options Container */}
      <div className="options flex w-full max-w-[1200px] min-w-[600px] h-[500px] mx-auto items-stretch overflow-hidden relative">
        {options.map((option, index) => (
          <div
            key={index}
            className={`
              option relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
              ${activeIndex === index ? 'active' : ''}
            `}
            style={{
              backgroundImage: `url('${option.image}')`,
              backgroundSize: activeIndex === index ? 'auto 100%' : 'auto 120%',
              backgroundPosition: 'center',
              backfaceVisibility: 'hidden',
              opacity: 1,
              transform: 'translateX(0)',
              minWidth: '60px',
              minHeight: '100px',
              margin: '0 4px',
              borderRadius: '24px',
              borderWidth: '1px',
              borderStyle: 'solid',
              borderColor: activeIndex === index ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.05)',
              cursor: 'pointer',
              backgroundColor: '#000820',
              boxShadow: activeIndex === index 
                ? '0 20px 60px rgba(0,8,51,0.80)' 
                : '0 10px 30px rgba(0,8,51,0.40)',
              flex: activeIndex === index ? '7 1 0%' : '1 1 0%',
              zIndex: activeIndex === index ? 10 : 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              position: 'relative',
              overflow: 'hidden',
              willChange: 'flex-grow, box-shadow, background-size, background-position'
            }}
            onClick={() => handleOptionClick(index)}
            onMouseEnter={() => handleOptionClick(index)}
          >
            {/* Shadow overlay effect to make text readable */}
            <div 
              className="shadow absolute inset-0 pointer-events-none transition-all duration-700 ease-in-out bg-gradient-to-t from-[#000820]/90 via-[#000820]/20 to-transparent"
              style={{
                opacity: activeIndex === index ? 1 : 0.8,
              }}
            ></div>
            
            {/* Expanded Content Layer (Visible only when active) */}
            <div 
              className="absolute left-6 bottom-[100px] w-[calc(100%-48px)] lg:w-[400px] bg-[#000833]/70 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] z-10"
              style={{
                opacity: activeIndex === index ? 1 : 0,
                transform: activeIndex === index ? 'translateY(0)' : 'translateY(20px)',
                pointerEvents: activeIndex === index ? 'auto' : 'none'
              }}
            >
              <h4 className="text-white font-bold text-lg mb-4 border-b border-white/20 pb-2">Key Features</h4>
              <ul className="space-y-3">
                {option.features?.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start text-sm text-white/90">
                    <span className="text-[var(--color-adf-red)] mr-2 text-lg leading-none mt-[-2px]">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Label with icon and info */}
            <div className="label absolute left-0 right-0 bottom-6 h-14 z-10 pointer-events-none w-full">
              <div className={`icon absolute top-0 w-[50px] h-[50px] flex items-center justify-center rounded-full backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.3)] border border-white/20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${activeIndex === index ? 'left-6 bg-[#FF1500]/90 border-[#FF1500]' : 'left-[5px] bg-[#000820]/80'}`}>
                {option.icon}
              </div>
              <div 
                className="info absolute top-0 left-[90px] text-white flex flex-col justify-center h-[50px] w-[250px] lg:w-[400px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: activeIndex === index ? 1 : 0,
                  transform: activeIndex === index ? 'translateX(0)' : 'translateX(20px)',
                  pointerEvents: activeIndex === index ? 'auto' : 'none'
                }}
              >
                <div className="main font-display font-black text-xl lg:text-2xl uppercase tracking-wider text-[#FFFFFF] line-clamp-1" title={option.title}>
                  {option.title}
                </div>
                <div className="sub text-xs lg:text-sm font-medium text-white/70 line-clamp-1 mt-0.5" title={option.description}>
                  {option.description}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Custom animations */}
      <style jsx>{`
        @keyframes slideFadeIn {
          0% {
            opacity: 0;
            transform: translateX(-60px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInFromTop {
          0% {
            opacity: 0;
            transform: translateY(-20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInTop {
          opacity: 0;
          transform: translateY(-20px);
          animation: fadeInFromTop 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
        }
        
        .delay-600 {
          animation-delay: 0.6s;
        }
      `}</style>
    </div>
  );
};

export default InteractiveSelector;
