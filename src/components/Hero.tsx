import React from 'react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-var(--header-height))] flex items-center bg-bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-serif font-medium text-slate-800 leading-tight">
              Turnkey Solar Power
              <br />
              <span className="text-primary italic">EPC & OM</span>
              <br />
              for Businesses
            </h1>
          </div>

          <div className="relative w-full flex justify-center lg:justify-end">
            <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px]">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sky-50/80 via-white to-slate-100/80 shadow-[0_20px_60px_rgba(0,0,0,0.16)]" />
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <motion.img
                  src="/globe.png"
                  alt="World with solar panels"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  initial={{ scale: 1.02 }}
                  animate={{ scale: [1.02, 1, 1.02] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                />

                <motion.div
                  className="absolute inset-0"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="absolute inset-0 rounded-full border border-primary/20" />

                  {[0, 72, 144, 216, 288].map((angle) => {
                    const radius = 150;
                    const rad = (angle * Math.PI) / 180;
                    const x = Math.cos(rad) * radius;
                    const y = Math.sin(rad) * radius;
                    return (
                      <motion.div
                        key={angle}
                        className="absolute w-3 h-3 rounded-full bg-primary shadow-lg"
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(${x}px, ${y}px)`,
                        }}
                        animate={{
                          scale: [1, 1.4, 1],
                          opacity: [1, 0.7, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: (angle % 72) * 0.1 }}
                      />
                    );
                  })}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

