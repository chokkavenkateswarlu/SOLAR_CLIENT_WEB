"use client";

import { motion, useInView } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";

/* ============================================
   Gallery — Premium project showcase
   ============================================ */

const galleryItems = [
  {
    id: 1,
    category: "Solar Fencing",
    title: "Farm Security Installation",
    location: "Piduguralla Region",
    image: "/images/project-1.jpg",
  },
  {
    id: 2,
    category: "Water Heaters",
    title: "Residential Installation",
    location: "Palnadu District",
    image: "/images/project-2.jpg",
  },
  {
    id: 3,
    category: "Street Lights",
    title: "Public Area Lighting",
    location: "Village Solar Project",
    image: "/images/project-3.jpg",
  },
  {
    id: 4,
    category: "Solar Fencing",
    title: "Commercial Perimeter",
    location: "Agricultural Land",
    image: "/images/project-4.jpg",
  },
  {
    id: 5,
    category: "Gate Installations",
    title: "Automated Gate System",
    location: "Premium Residence",
    image: "/images/project-5.jpg",
  },
  {
    id: 6,
    category: "Solar Panels",
    title: "Rooftop Solar Array",
    location: "Industrial Building",
    image: "/images/project-6.jpg",
  },
];

const categories = ["All", "Solar Fencing", "Water Heaters", "Street Lights", "Gate Installations", "Solar Panels"];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="work" className="relative py-24 bg-white overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-solar-gold/5 blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-solar-blue/5 blur-3xl translate-y-1/2 translate-x-1/2" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Real Project
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              {" "}Installations
            </span>
          </h2>
          <p className="text-solar-gray-500 max-w-2xl mx-auto">
            Explore our portfolio of premium solar installations across Andhra Pradesh. Each project represents our commitment to excellence and customer satisfaction.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-solar-gold to-solar-yellow text-solar-deep shadow-lg shadow-solar-gold/30"
                  : "bg-solar-gray-100 text-solar-gray-600 hover:bg-solar-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              onClick={() => setSelectedImage(item.id)}
              className="group relative overflow-hidden rounded-2xl cursor-pointer h-64 sm:h-72"
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-solar-deep/80 via-solar-deep/20 to-transparent group-hover:from-solar-deep/90 transition-all duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="inline-block px-3 py-1 bg-solar-gold/20 backdrop-blur-sm rounded-full mb-3">
                    <p className="text-xs font-semibold text-solar-gold">{item.category}</p>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-solar-gray-200">{item.location}</p>
                </motion.div>
              </div>

              {/* Static overlay for non-hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-solar-deep/60 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <p className="text-xs font-semibold text-solar-gold mb-1">{item.category}</p>
                <p className="text-sm font-bold text-white">{item.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Image Modal/Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-auto max-h-96"
            >
              <Image
                src={galleryItems.find(item => item.id === selectedImage)?.image || ''}
                alt="Enlarged project"
                width={800}
                height={600}
                className="w-full h-full object-cover rounded-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
