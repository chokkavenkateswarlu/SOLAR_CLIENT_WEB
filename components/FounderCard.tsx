"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface FounderCardProps {
  name: string;
  role: string;
  image?: string;
  delay?: number;
}

export default function FounderCard({ name, role, image, delay = 0 }: FounderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      className="flex flex-col items-center"
    >
      {/* Image container with glow */}
      <div className="relative mb-4 group">
        {/* Animated glow background */}
        <motion.div
          animate={{ 
            boxShadow: [
              "0 0 30px rgba(245, 158, 11, 0.2)",
              "0 0 60px rgba(245, 158, 11, 0.4)",
              "0 0 30px rgba(245, 158, 11, 0.2)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute inset-0 rounded-2xl"
        />
        
        {/* Image placeholder or actual image */}
        <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-gradient-to-br from-solar-gold/20 to-solar-blue/20 border-2 border-solar-gold/30 backdrop-blur-sm">
          {image ? (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg className="w-16 h-16 text-solar-gold/50" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Name and Role */}
      <h3 className="text-lg font-bold font-[family-name:var(--font-outfit)] text-white text-center">
        {name}
      </h3>
      <p className="text-sm text-solar-gold/80 text-center">
        {role}
      </p>
    </motion.div>
  );
}
