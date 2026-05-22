'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import Image from 'next/image';

interface RouteCardProps {
  title: string;
  location: string;
  imageUrl: string;
  price: string;
}

export default function RouteCard({ title, location, imageUrl, price }: RouteCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-primary dark:text-secondary uppercase tracking-wider">
          {price}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400 mb-2">
          <MapPin className="w-4 h-4" />
          <span className="text-xs font-medium uppercase tracking-tight">{location}</span>
        </div>
        
        <h3 className="font-playfair text-xl font-bold mb-4 text-black dark:text-white">
          {title}
        </h3>

        <button className="w-full py-3 bg-transparent border border-primary/20 dark:border-secondary/20 hover:bg-primary hover:text-white dark:hover:bg-secondary dark:hover:text-black transition-all rounded-xl font-inter text-sm font-semibold">
          Detayları İncele
        </button>
      </div>
    </motion.div>
  );
}
