// Author: Rohan
'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DrobletLogo } from './logo';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500); // Wait for a moment at 100%
          return 100;
        }
        const diff = Math.random() * 25;
        return Math.min(oldProgress + diff, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -100,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] bg-[#000820] flex flex-col items-center justify-center p-6"
        >
          {/* Central Logo with scaling animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-12"
          >
            <DrobletLogo className="scale-150" />
          </motion.div>

          {/* Precision Loading Bar Container */}
          <div className="w-full max-w-[300px] h-1 bg-white/10 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute inset-y-0 left-0 bg-[#FF1500]"
            />
          </div>

          {/* Branded Loading Details */}
          <div className="mt-8 flex flex-col items-center gap-2">
            <div className="text-[10px] font-black tracking-[0.4em] text-white/40 uppercase">
              Initializing AI Engine
            </div>
            <div className="text-[10px] font-mono text-[#FF1500] font-bold">
              {Math.round(progress)}%
            </div>
          </div>

          {/* Background Ambience */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] rounded-full bg-gradient-radial from-blue-900/10 via-transparent to-transparent blur-[150px] pointer-events-none z-0" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
