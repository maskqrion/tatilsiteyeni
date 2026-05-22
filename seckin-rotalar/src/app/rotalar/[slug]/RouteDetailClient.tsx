'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Clock, Users, ShieldCheck } from 'lucide-react';

interface RouteData {
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  location: string;
}

export default function RouteDetailClient({ routeData }: { routeData: RouteData }) {
  return (
    <main className="min-h-screen bg-white dark:bg-background-dark">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative h-full w-full"
        >
          <Image
            src={routeData.imageUrl}
            alt={routeData.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex items-center justify-center gap-2 text-white/90 mb-4"
            >
              <MapPin className="w-5 h-5" />
              <span className="font-inter font-medium tracking-widest uppercase text-sm">{routeData.location}</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            >
              {routeData.title}
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <h2 className="font-playfair text-3xl font-bold mb-8 text-primary dark:text-secondary">Eşsiz Bir Deneyim</h2>
              <p className="font-inter text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                {routeData.description}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-black/5 dark:border-white/10">
                <div className="flex flex-col items-center text-center gap-2">
                  <Clock className="w-6 h-6 text-primary dark:text-secondary" />
                  <span className="text-xs font-bold uppercase">8 Gün</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <Users className="w-6 h-6 text-primary dark:text-secondary" />
                  <span className="text-xs font-bold uppercase">Maks. 6 Kişi</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-primary dark:text-secondary" />
                  <span className="text-xs font-bold uppercase">Her Şey Dahil</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <MapPin className="w-6 h-6 text-primary dark:text-secondary" />
                  <span className="text-xs font-bold uppercase">Özel Rehber</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-1"
            >
              <div className="bg-surface-light dark:bg-surface-dark p-8 rounded-3xl border border-black/5 dark:border-white/10 shadow-xl sticky top-24">
                <div className="mb-6">
                  <span className="text-sm text-gray-500 dark:text-gray-400 block mb-1">Kişi Başı Başlayan Fiyat</span>
                  <div className="text-3xl font-playfair font-bold text-primary dark:text-secondary">{routeData.price}</div>
                </div>
                
                <button className="w-full py-4 bg-primary text-white dark:bg-secondary dark:text-black rounded-xl font-bold tracking-wide hover:opacity-90 transition-opacity mb-4">
                  REZERVASYON YAP
                </button>
                <p className="text-center text-xs text-gray-400">Ücretsiz iptal ve 7/24 destek hizmeti dahildir.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
