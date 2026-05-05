"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

/* ============================================
   Services Section — Premium card layout
   ============================================ */

const services = [
  {
    title: "Solar Fencing",
    titleTe: "సోలార్ ఫెన్సింగ్",
    description: "Protect farms, poultry, and properties with solar-powered electric fencing — no electricity bills, 24/7 security.",
    descTe: "పొలాలు, కోళ్ల ఫారాలు మరియు ఆస్తులను సోలార్ విద్యుత్ ఫెన్సింగ్‌తో రక్షించుకోండి.",
    image: "/images/solar-fencing.png",
    features: ["Farms & Agriculture", "Poultry Protection", "Home Security"],
    icon: "🛡️",
  },
  {
    title: "Solar Water Heaters",
    titleTe: "సోలార్ వాటర్ హీటర్లు",
    description: "Energy-efficient hot water solutions for homes and businesses. Save money with free solar heating all year round.",
    descTe: "ఇళ్లు మరియు వ్యాపారాల కోసం శక్తి-సమర్ధవంతమైన వేడి నీటి పరిష్కారాలు.",
    image: "/images/solar-water-heater.png",
    features: ["Home Use", "Commercial", "Energy Saving"],
    icon: "💧",
  },
  {
    title: "Solar Street Lights",
    titleTe: "సోలార్ స్ట్రీట్ లైట్లు",
    description: "Illuminate streets, campuses, and rural roads with powerful solar LED lights — zero running cost.",
    descTe: "వీధులు, క్యాంపస్‌లు మరియు గ్రామీణ రోడ్లను సోలార్ LED లైట్లతో వెలిగించండి.",
    image: "/images/solar-street-light.png",
    features: ["Villages & Towns", "Campus Lighting", "Road Safety"],
    icon: "💡",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="relative py-24 bg-solar-gray-50 overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-solar-navy to-transparent" />
      <div className="absolute -bottom-1/2 left-1/4 w-96 h-96 rounded-full bg-solar-gold/5 blur-3xl" />
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-solar-blue/5 blur-3xl translate-x-1/2" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
            Premium Solar Solutions
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-blue to-solar-light-blue">
              {" "}for Every Need
            </span>
          </h2>
          <p className="text-solar-gray-500 max-w-2xl mx-auto mb-2">
            Industry-leading solar products with professional installation services across Andhra Pradesh
          </p>
          <p
            className="text-lg text-solar-gold/80 telugu"
            style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            ప్రతి అవసరానికి సోలార్ పరిష్కారాలు
          </p>
        </motion.div>

        {/* Service cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative h-full"
            >
              {/* Gradient shadow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-solar-gold/20 to-solar-blue/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg" />

              {/* Card */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-solar-deep/5 hover:shadow-2xl hover:shadow-solar-blue/15 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-solar-gold/10 to-solar-blue/10">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-solar-deep/40 to-transparent" />
                  
                  {/* Icon badge */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-4 right-4 text-4xl"
                  >
                    {service.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-1">
                    {service.title}
                  </h3>
                  <p
                    className="text-sm text-solar-gold font-medium mb-3 telugu"
                    style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
                  >
                    {service.titleTe}
                  </p>
                  <p className="text-solar-gray-500 text-sm leading-relaxed mb-4 flex-grow">
                    {service.description}
                  </p>

                  {/* Feature tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.features.map((f) => (
                      <span
                        key={f}
                        className="px-3 py-1 text-xs font-medium text-solar-blue bg-solar-light-blue/10 rounded-full hover:bg-solar-light-blue/20 transition-colors"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-solar-blue group-hover:text-solar-gold transition-colors duration-300 mt-auto"
                  >
                    Get a Quote
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
