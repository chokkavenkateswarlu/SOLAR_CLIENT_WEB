"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ============================================
   Trust & Authority Section — Premium features
   ============================================ */

const features = [
  {
    icon: "🛡️",
    title: "24/7 Protection",
    description: "Round-the-clock solar-powered security monitoring system",
    telugu: "24/7 కాపాడు",
  },
  {
    icon: "🌱",
    title: "Eco-Friendly",
    description: "100% renewable energy — zero carbon footprint",
    telugu: "పరిసర-స్నేహపూర్వక",
  },
  {
    icon: "⚡",
    title: "Long-lasting Systems",
    description: "15+ years of reliable operation & warranty",
    telugu: "దీర్ఘకాలిక వ్యవస్థలు",
  },
  {
    icon: "🏆",
    title: "Expert Installation",
    description: "Professional certified technicians with years of experience",
    telugu: "నిపుణ ఇన్‌స్టలేషన్",
  },
  {
    icon: "🤝",
    title: "Trusted Local Service",
    description: "Serving Andhra Pradesh with dedication and excellence",
    telugu: "స్థానిక సేవ",
  },
  {
    icon: "💡",
    title: "Cutting-Edge Tech",
    description: "Latest solar technology & smart automation systems",
    telugu: "ఆధుनిక సాంకేతిక",
  },
];

export default function TrustAuthority() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-24 bg-solar-deep overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-solar-gold/5 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-solar-blue/5 blur-3xl"
        />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-white mb-4">
            Premium Solar Solutions
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              {" "}You Can Trust
            </span>
          </h2>
          <p className="text-solar-gray-300 max-w-2xl mx-auto">
            Experience the difference with cutting-edge solar technology and expert installation services
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative"
            >
              {/* Gradient background on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-solar-gold/10 to-solar-blue/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

              {/* Card */}
              <div className="relative bg-solar-navy/50 backdrop-blur-sm border border-solar-gray-700/50 rounded-2xl p-8 hover:border-solar-gold/30 transition-all duration-300 h-full">
                {/* Icon */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.1 }}
                  className="text-5xl mb-4"
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold font-[family-name:var(--font-outfit)] text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-solar-gray-300 text-sm mb-4 leading-relaxed">
                  {feature.description}
                </p>
                <p
                  className="text-xs text-solar-gold/60 telugu"
                  style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
                >
                  {feature.telugu}
                </p>

                {/* Corner accent */}
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-gradient-to-br from-solar-gold/10 to-solar-yellow/10 opacity-0 group-hover:opacity-100 transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-solar-gold to-solar-yellow text-solar-deep font-bold rounded-full hover:shadow-2xl hover:shadow-solar-gold/50 hover:scale-105 transition-all duration-300"
          >
            Get Your Free Solar Consultation
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
