"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

/* ============================================
   Work Showcase — Gallery grid
   ============================================ */

const galleryItems = [
  {
    src: "/images/solar-fencing.png",
    title: "Farm Solar Fencing",
    titleTe: "వ్యవసాయ సోలార్ ఫెన్సింగ్",
    category: "Fencing",
  },
  {
    src: "/images/gallery-1.png",
    title: "Poultry Protection",
    titleTe: "కోళ్ల ఫారం రక్షణ",
    category: "Fencing",
  },
  {
    src: "/images/gallery-2.png",
    title: "Solar Security Gate",
    titleTe: "సోలార్ సెక్యూరిటీ గేట్",
    category: "Security",
  },
  {
    src: "/images/solar-water-heater.png",
    title: "Rooftop Water Heater",
    titleTe: "రూఫ్‌టాప్ వాటర్ హీటర్",
    category: "Heaters",
  },
  {
    src: "/images/solar-street-light.png",
    title: "Village Street Light",
    titleTe: "గ్రామ వీధి లైట్",
    category: "Lights",
  },
  {
    src: "/images/after.png",
    title: "Protected Farmland",
    titleTe: "రక్షించబడిన వ్యవసాయ భూమి",
    category: "Fencing",
  },
];

export default function WorkShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="work" className="relative py-24 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
            Recent{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              Installations
            </span>
          </h2>
          <p
            className="text-lg text-solar-gold/80 telugu"
            style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            ఇటీవలి ఇన్‌స్టాలేషన్లు
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className={`object-cover transition-transform duration-700 ${
                  hoveredIdx === i ? "scale-110" : "scale-100"
                }`}
              />
              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-solar-deep/90 via-solar-deep/30 to-transparent transition-opacity duration-500 ${
                  hoveredIdx === i ? "opacity-100" : "opacity-0"
                }`}
              />
              {/* Content on hover */}
              <div
                className={`absolute bottom-0 left-0 right-0 p-6 transition-all duration-500 ${
                  hoveredIdx === i ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <span className="inline-block px-3 py-1 text-xs font-bold text-solar-deep bg-solar-gold rounded-full mb-2">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                <p
                  className="text-sm text-solar-gold/80 telugu"
                  style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
                >
                  {item.titleTe}
                </p>
              </div>
              {/* Always visible category badge */}
              <div
                className={`absolute top-4 right-4 transition-opacity duration-300 ${
                  hoveredIdx === i ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="px-3 py-1 text-xs font-bold text-solar-deep bg-solar-gold/90 rounded-full shadow-lg">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
