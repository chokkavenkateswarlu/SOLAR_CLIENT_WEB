"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import FounderCard from "./FounderCard";

/* ============================================
   Hero Section — Full screen with founder info
   ============================================ */

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt="Solar panels across farmland"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-solar-deep/85 via-solar-navy/75 to-solar-deep/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-solar-deep/70 via-transparent to-solar-deep/40" />
      </div>

      {/* Animated decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Glowing orbs */}
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.3, 0.6, 0.3], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-solar-gold/15 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-solar-light-blue/12 blur-3xl"
        />
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-solar-gold/5 blur-sm"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side — Text content */}
          <motion.div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solar-gold/10 border border-solar-gold/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-solar-gold animate-pulse" />
              <span className="text-sm font-medium text-solar-gold">
                Trusted Solar Solutions in Andhra Pradesh
              </span>
            </motion.div>

            {/* English Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold font-[family-name:var(--font-outfit)] text-white leading-tight mb-4"
            >
              Power Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
                Protection
              </span>
              <br />
              with Solar Intelligence
            </motion.h1>

            {/* Telugu Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-solar-gold/80 mb-6 telugu"
              style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
            >
              సోలార్ శక్తితో మీ భద్రతను పెంచుకోండి
            </motion.p>

            {/* Service tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              {["Solar Fencing", "Water Heaters", "Street Lights"].map((service) => (
                <span
                  key={service}
                  className="px-4 py-2 text-sm font-medium text-solar-gray-300 border border-solar-gray-600/50 rounded-full backdrop-blur-sm hover:border-solar-gold/50 hover:text-solar-gold transition-all duration-300"
                >
                  {service}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <a
                href="#contact"
                id="hero-consultation-btn"
                className="group relative inline-flex items-center gap-2 px-8 py-4 text-base font-bold bg-gradient-to-r from-solar-gold to-solar-yellow text-solar-deep rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-solar-gold/40 hover:scale-105 w-full sm:w-auto justify-center sm:justify-start"
              >
                <span className="relative z-10">Get Free Consultation</span>
                <svg className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>

              <a
                href="https://wa.me/917075228198?text=Hi%20BSR%20Solar%2C%20I%20need%20details%20about%20solar%20fencing%20and%20security%20systems."
                target="_blank"
                rel="noopener noreferrer"
                id="hero-whatsapp-btn"
                className="group relative inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white border-2 border-white/20 rounded-full hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center sm:justify-start"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.007-5.044 5.649-5.044 9.676 0 2.6.761 5.053 2.118 7.099l-2.27 6.638 6.979-2.23c2.015 1.101 4.288 1.784 6.79 1.784 5.009 0 9.093-3.695 9.093-8.409 0-2.247-.804-4.346-2.118-5.979-1.315-1.635-3.19-2.9-5.405-3.289a9.773 9.773 0 00-1.112-.074z" />
                </svg>
                WhatsApp
              </a>
            </motion.div>
          </motion.div>

          {/* Right side — Founder section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex flex-col items-center gap-8"
          >
            {/* Animated background glow */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 60px rgba(245, 158, 11, 0.15)",
                  "0 0 120px rgba(245, 158, 11, 0.25)",
                  "0 0 60px rgba(245, 158, 11, 0.15)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 w-96 h-96 rounded-full blur-3xl -z-10"
            />

            {/* Founder cards */}
            <div className="space-y-8">
              <FounderCard 
                name="P. Gopi" 
                role="Founder & Sales Head" 
                delay={0.6}
              />
              <FounderCard 
                name="B. Srinivasa Rao" 
                role="Co-Founder & Business Head" 
                delay={0.8}
              />
            </div>

            {/* Trust badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="mt-4 px-6 py-4 rounded-2xl bg-gradient-to-r from-solar-gold/10 to-solar-yellow/10 border border-solar-gold/30 backdrop-blur-sm text-center"
            >
              <p className="text-sm font-semibold text-solar-gold mb-1">
                ✓ Verified Solar Partner
              </p>
              <p className="text-xs text-solar-gray-300">
                8+ Years of Excellence in Solar Solutions
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-solar-gold rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
