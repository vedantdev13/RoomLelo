import React from 'react';
import { motion } from 'framer-motion';

const HouseIllustration = () => {
  return (
    <div className="relative w-full max-w-md mx-auto aspect-square flex items-center justify-center pointer-events-none">
      
      {/* Background Glows */}
      <div className="absolute inset-0 bg-primary-500/20 blur-[80px] rounded-full mix-blend-screen animate-blob"></div>
      <div className="absolute inset-0 bg-accent-500/20 blur-[80px] rounded-full mix-blend-screen animate-blob" style={{ animationDelay: '2s' }}></div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-0 glass-card px-4 py-2 border-primary-500/30 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.3)] z-20"
      >
        <span className="w-2 h-2 rounded-full bg-primary-400 shadow-[0_0_8px_#38bdf8]"></span>
        <span className="text-xs font-semibold text-primary-100">AI Match</span>
      </motion.div>

      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 -left-4 glass-card px-4 py-2 border-green-500/30 flex items-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.3)] z-20"
      >
        <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]"></span>
        <span className="text-xs font-semibold text-green-100">Verified</span>
      </motion.div>

      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-24 -right-8 glass-card px-4 py-2 border-accent-500/30 flex items-center gap-2 shadow-[0_0_15px_rgba(168,85,247,0.3)] z-20"
      >
        <span className="w-2 h-2 rounded-full bg-accent-400 shadow-[0_0_8px_#c084fc]"></span>
        <span className="text-xs font-semibold text-accent-100">No Broker</span>
      </motion.div>

      {/* Main 3D House Illustration */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", opacity: { duration: 1 } }}
        className="relative z-10 w-64 h-64"
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
          <defs>
            <linearGradient id="roofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#9333ea" />
            </linearGradient>
            <linearGradient id="wallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="windowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#e0f2fe" />
            </linearGradient>
          </defs>

          {/* Base Shadow */}
          <ellipse cx="100" cy="180" rx="60" ry="15" fill="rgba(0,0,0,0.5)" filter="blur(5px)" />

          {/* Left Wall (Perspective) */}
          <path d="M 40 100 L 100 120 L 100 170 L 40 150 Z" fill="url(#wallGrad)" opacity="0.8" />
          
          {/* Right Wall */}
          <path d="M 100 120 L 160 100 L 160 150 L 100 170 Z" fill="url(#wallGrad)" />

          {/* Roof Left */}
          <path d="M 40 100 L 100 50 L 100 120 Z" fill="url(#roofGrad)" opacity="0.9" />

          {/* Roof Right */}
          <path d="M 100 50 L 160 100 L 100 120 Z" fill="url(#roofGrad)" />
          
          {/* Windows Right Wall */}
          <rect x="115" y="125" width="15" height="20" rx="2" fill="url(#windowGrad)" transform="skewY(-18) rotate(5)" />
          <rect x="140" y="115" width="15" height="20" rx="2" fill="url(#windowGrad)" transform="skewY(-18) rotate(5)" />

          {/* Door Left Wall */}
          <path d="M 60 140 L 75 145 L 75 162 L 60 157 Z" fill="#0f172a" />
          
          {/* Highlights / Glass Glare */}
          <path d="M 100 50 L 110 60 L 110 115 L 100 120 Z" fill="white" opacity="0.1" />
          <path d="M 100 120 L 110 116 L 110 166 L 100 170 Z" fill="white" opacity="0.15" />
        </svg>
      </motion.div>
    </div>
  );
};

export default HouseIllustration;
