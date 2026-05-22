'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 text-center z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-playfair text-5xl md:text-7xl font-bold mb-6 text-primary dark:text-secondary leading-tight"
        >
          Sıradanlığın Ötesinde <br /> Bir Keşif
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="font-inter text-lg md:text-xl mb-10 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Sadece size özel tasarlanmış, eşsiz seyahat rotalarıyla tanışın.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          <button className="bg-primary hover:bg-primary/90 text-white font-inter font-medium tracking-wide px-10 py-4 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-xl uppercase text-sm">
            Rotaları Keşfet
          </button>
        </motion.div>
      </div>

      {/* Lüks detay: Dekoratif gradyanlar */}
      <div className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-20 overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-primary rounded-full blur-[150px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-secondary rounded-full blur-[150px]" />
      </div>
    </section>
  );
}
