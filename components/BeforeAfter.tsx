"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

/* ============================================
   Before vs After Section
   ============================================ */

export default function BeforeAfter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 bg-solar-gray-50 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-solar-gold/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-solar-light-blue/5 blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Transformation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
            Before{" "}
            <span className="text-solar-gray-400">vs</span>{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              After
            </span>
          </h2>
          <p className="text-solar-gray-500 max-w-xl mx-auto">
            See the transformation — from unprotected land to fully secured solar-fenced property.
          </p>
          <p
            className="text-base text-solar-gold/80 mt-2 telugu"
            style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            మార్పును చూడండి — రక్షణ లేని భూమి నుండి పూర్తిగా సురక్షితమైన సోలార్ ఫెన్సింగ్ వరకు
          </p>
        </motion.div>

        {/* Comparison cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="group relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <div className="aspect-[4/3] relative">
                <Image
                  src="/images/before.png"
                  alt="Unprotected farmland before solar fencing"
                  fill
                  className="object-cover"
                />
                {/* Red overlay tint */}
                <div className="absolute inset-0 bg-red-900/20" />
              </div>
              {/* Label */}
              <div className="absolute top-6 left-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-red-500/90 backdrop-blur-sm rounded-full">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span className="text-sm font-bold text-white">BEFORE</span>
                </div>
              </div>
              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-lg font-bold text-white mb-1">Unprotected Land</h3>
                <p className="text-sm text-red-200">
                  Vulnerable to animal intrusions, theft, and crop damage
                </p>
              </div>
            </div>
            {/* Issues list */}
            <div className="mt-6 space-y-3">
              {[
                "No perimeter security",
                "Crop damage from animals",
                "Risk of trespassing",
              ].map((issue) => (
                <div key={issue} className="flex items-center gap-3 text-solar-gray-600">
                  <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span className="text-sm">{issue}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="group relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl ring-2 ring-solar-gold/30">
              <div className="aspect-[4/3] relative">
                <Image
                  src="/images/after.png"
                  alt="Protected farmland with solar fencing installed"
                  fill
                  className="object-cover"
                />
                {/* Green overlay tint */}
                <div className="absolute inset-0 bg-green-900/10" />
              </div>
              {/* Label */}
              <div className="absolute top-6 left-6">
                <div className="flex items-center gap-2 px-4 py-2 bg-green-500/90 backdrop-blur-sm rounded-full">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-bold text-white">AFTER</span>
                </div>
              </div>
              {/* Recommended badge */}
              <div className="absolute top-6 right-6">
                <div className="px-3 py-1 bg-solar-gold text-solar-deep text-xs font-bold rounded-full animate-pulse-glow">
                  ✨ BSR Solar
                </div>
              </div>
              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-lg font-bold text-white mb-1">Fully Protected</h3>
                <p className="text-sm text-green-200">
                  24/7 solar-powered security fencing installed
                </p>
              </div>
            </div>
            {/* Benefits list */}
            <div className="mt-6 space-y-3">
              {[
                "Complete perimeter protection",
                "Zero electricity cost",
                "Deters animals and intruders",
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 text-solar-gray-600">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
