"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/* ============================================
   Location Section — Address + Google Map embed
   ============================================ */

export default function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Our Location
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
            Find{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-blue to-solar-light-blue">
              Us Here
            </span>
          </h2>
          <p
            className="text-lg text-solar-gold/80 telugu"
            style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            మమ్మల్ని ఇక్కడ కనుగొనండి
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Address info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="bg-solar-gray-50 rounded-3xl p-8 border border-solar-gray-200">
              {/* Location pin */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-solar-light-blue/10 flex items-center justify-center text-solar-light-blue flex-shrink-0">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-1">
                    BSR Solar Security Systems
                  </h3>
                  <p className="text-solar-gray-500 text-sm leading-relaxed">
                    Piduguralla, Palnadu District,
                    <br />
                    Andhra Pradesh - 522413
                  </p>
                  <p
                    className="text-sm text-solar-gold mt-2 telugu"
                    style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
                  >
                    పీడుగురాళ్ల, పల్నాడు జిల్లా, ఆంధ్రప్రదేశ్ - 522413
                  </p>
                </div>
              </div>

              {/* Contact details */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-solar-gray-500">P. Gopi</p>
                    <a href="tel:7075228198" className="text-solar-deep font-semibold hover:text-solar-light-blue transition-colors">
                      7075228198
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-solar-gray-500">B. Srinivasa Rao</p>
                    <a href="tel:8978435530" className="text-solar-deep font-semibold hover:text-solar-light-blue transition-colors">
                      8978435530
                    </a>
                  </div>
                </div>
              </div>

              {/* Directions CTA */}
              <a
                href="https://maps.google.com/?q=Piduguralla+Palnadu+Andhra+Pradesh+522413"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-solar-light-blue text-white font-semibold rounded-full hover:bg-solar-blue transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-solar-deep/10 border border-solar-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122418.4009895654!2d79.82867835!3d16.4179815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fd7f2f73a5df%3A0xd0c28bb9fed3c8c4!2sPiduguralla%2C%20Andhra%20Pradesh%20522413!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BSR Solar Security Systems Location"
                className="w-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
