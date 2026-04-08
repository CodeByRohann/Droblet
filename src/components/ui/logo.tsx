// Author: Rohan
'use client';
import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
}

export const DrobletLogo: React.FC<LogoProps> = ({ className }) => {
  const lettersDrob = "DROB".split("");
  const lettersLet = "LET".split("");

  const containerVariants = {
    initial: {},
    hover: {
      transition: {
        staggerChildren: 0.04
      }
    }
  };

  const letterVariants = {
    initial: { y: 0 },
    hover: { 
      y: -3,
      transition: { 
        duration: 0.4,
        ease: "backOut"
      }
    }
  };

  return (
    <motion.div 
      initial="initial"
      whileHover="hover"
      className={`flex items-center gap-3 group cursor-pointer ${className}`}
    >
      <div className="relative">
        <motion.svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          {/* Outer Ring - Dynamic drawing & high-energy spin on hover */}
          <motion.path
            d="M22 2C10.9543 2 2 10.9543 2 22C2 33.0457 10.9543 42 22 42"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            variants={{
              initial: { pathLength: 0, opacity: 0 },
              animate: { pathLength: 1, opacity: 1 },
              hover: { 
                rotate: 180, 
                stroke: "#FF1500",
                transition: { duration: 0.8, ease: "anticipate" }
              }
            }}
            initial="initial"
            animate="animate"
            transition={{ duration: 1.5, ease: "backOut" }}
          />

          {/* Inner Node / Droplet - Pulsing and Reactive */}
          <motion.path
            d="M22 2C33.0457 2 42 10.9543 42 22C42 33.0457 33.0457 42 22 42C22 42 22 32 22 22C22 12 22 2 22 2Z"
            fill="url(#droblet_gradient_v3)"
            variants={{
              initial: { scale: 0.9, opacity: 0 },
              animate: { scale: [0.95, 1, 0.95], opacity: 1 },
              hover: { 
                scale: 1.25,
                filter: "brightness(1.5)",
                transition: { duration: 0.4 }
              }
            }}
            initial="initial"
            animate="animate"
            transition={{ 
              animate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              initial: { duration: 0.8, delay: 0.2 }
            }}
          />

          <defs>
            <linearGradient id="droblet_gradient_v3" x1="22" y1="2" x2="22" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FF1500" />
              <stop offset="1" stopColor="#000820" />
            </linearGradient>
          </defs>
        </motion.svg>
        
        {/* Glow effect on hover */}
        <motion.div 
          variants={{
            initial: { opacity: 0, scale: 0.8 },
            hover: { opacity: 0.7, scale: 1.6 }
          }}
          className="absolute inset-0 bg-[#FF1500]/30 blur-2xl rounded-full z-0 pointer-events-none"
        />
      </div>

      {/* Synergistic Typography Animation */}
      <motion.div 
        variants={containerVariants}
        className="flex items-center"
      >
        {/* DROB (White) */}
        {lettersDrob.map((char, i) => (
          <motion.span
            key={`drob-${i}`}
            variants={letterVariants}
            className="text-2xl font-display font-black tracking-[-0.04em] text-white uppercase leading-none inline-block pb-1"
          >
            {char}
          </motion.span>
        ))}

        {/* LET (Red) */}
        {lettersLet.map((char, i) => (
          <motion.span
            key={`let-${i}`}
            variants={{
              ...letterVariants,
              hover: {
                ...letterVariants.hover,
                color: ["#FF1500", "#FFFFFF", "#FF1500"],
                transition: { duration: 0.6 }
              }
            }}
            className="text-2xl font-display font-black tracking-[-0.04em] text-[#FF1500] uppercase leading-none inline-block pb-1"
          >
            {char}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
};
