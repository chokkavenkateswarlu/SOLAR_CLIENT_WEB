"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ============================================
   Why Choose Us — Benefits section
   ============================================ */

const reasons = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Expert Installation",
    titleTe: "నిపుణుల ఇన్‌స్టాలేషన్",
    desc: "Skilled technicians with years of experience in solar systems.",
    descTe: "సోలార్ సిస్టమ్‌లలో సంవత్సరాల అనుభవం గల నిపుణులు.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Affordable Pricing",
    titleTe: "సరసమైన ధరలు",
    desc: "Competitive rates without compromising on quality.",
    descTe: "నాణ్యతను రాజీ పడకుండా పోటీ ధరలు.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    title: "Long-lasting Systems",
    titleTe: "దీర్ఘకాలిక వ్యవస్థలు",
    desc: "Durable materials and robust design for 15+ years of service.",
    descTe: "15+ సంవత్సరాల సేవ కోసం మన్నికైన మెటీరియల్స్.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Trusted Local Service",
    titleTe: "నమ్మకమైన స్థానిక సేవ",
    desc: "Based in Piduguralla, serving Palnadu and all of Andhra Pradesh.",
    descTe: "పీడుగురాళ్లలో ఉన్నాం, పల్నాడు & ఆంధ్రప్రదేశ్ అంతటా సేవ.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 bg-gradient-to-b from-solar-deep via-solar-navy to-solar-deep overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "50px 50px",
          }}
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
            Why BSR Solar
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-white mb-4">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              BSR Solar?
            </span>
          </h2>
          <p
            className="text-lg text-solar-gold/70 telugu"
            style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            BSR సోలార్‌ను ఎందుకు ఎంచుకోవాలి?
          </p>
        </motion.div>

        {/* Reasons grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-solar-gold/30 transition-all duration-500"
            >
              {/* Number */}
              <span className="absolute top-4 right-4 text-5xl font-black text-white/5 font-[family-name:var(--font-outfit)]">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-solar-gold/10 flex items-center justify-center text-solar-gold mb-5 group-hover:bg-solar-gold/20 group-hover:scale-110 transition-all duration-300">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold font-[family-name:var(--font-outfit)] text-white mb-1">
                {reason.title}
              </h3>
              <p
                className="text-sm text-solar-gold/70 mb-3 telugu"
                style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
              >
                {reason.titleTe}
              </p>

              {/* Description */}
              <p className="text-sm text-solar-gray-400 leading-relaxed mb-2">
                {reason.desc}
              </p>
              <p
                className="text-xs text-solar-gray-500 telugu"
                style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
              >
                {reason.descTe}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
