"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

/* ============================================
   Contact Section — Conversion-focused
   ============================================ */

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message with form data
    const msg = `Hi BSR Solar! I'm ${formData.name}. Phone: ${formData.phone}. Message: ${formData.message}`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/917075228198?text=${encoded}`, "_blank");
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 bg-solar-gray-50 overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-solar-gold/5 blur-3xl -translate-y-1/2 translate-x-1/3" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
            Ready to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              Go Solar?
            </span>
          </h2>
          <p className="text-solar-gray-500 max-w-xl mx-auto">
            Contact us today for a free consultation. We&apos;ll help you choose the right solar solution.
          </p>
          <p
            className="text-base text-solar-gold/80 mt-2 telugu"
            style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
          >
            ఉచిత సంప్రదింపు కోసం ఈ రోజే మమ్మల్ని సంప్రదించండి
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact methods */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Phone cards */}
            <div className="bg-white rounded-2xl p-6 shadow-lg shadow-solar-deep/5 border border-solar-gray-100">
              <h3 className="text-lg font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
                📞 Call Us Directly
              </h3>
              <div className="space-y-4">
                {/* Gopi */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-solar-gray-50 hover:bg-solar-gold/5 transition-colors">
                  <div>
                    <p className="font-semibold text-solar-deep">P. Gopi</p>
                    <p className="text-sm text-solar-gray-500">Sales & Installation</p>
                  </div>
                  <a
                    href="tel:7075228198"
                    id="contact-call-gopi"
                    className="px-5 py-2.5 bg-solar-light-blue text-white text-sm font-semibold rounded-full hover:bg-solar-blue transition-colors"
                  >
                    7075228198
                  </a>
                </div>
                {/* Srinivasa Rao */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-solar-gray-50 hover:bg-solar-gold/5 transition-colors">
                  <div>
                    <p className="font-semibold text-solar-deep">B. Srinivasa Rao</p>
                    <p className="text-sm text-solar-gray-500">Business Head</p>
                  </div>
                  <a
                    href="tel:8978435530"
                    id="contact-call-rao"
                    className="px-5 py-2.5 bg-solar-light-blue text-white text-sm font-semibold rounded-full hover:bg-solar-blue transition-colors"
                  >
                    8978435530
                  </a>
                </div>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="tel:7075228198"
                id="contact-call-now"
                className="group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl shadow-lg shadow-solar-deep/5 border border-solar-gray-100 hover:border-solar-light-blue/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-solar-light-blue/10 flex items-center justify-center text-solar-light-blue group-hover:bg-solar-light-blue group-hover:text-white transition-all duration-300">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-sm font-bold text-solar-deep">Call Now</span>
                <span
                  className="text-xs text-solar-gold telugu"
                  style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
                >
                  ఇప్పుడు కాల్ చేయండి
                </span>
              </a>

              <a
                href="https://wa.me/917075228198?text=Hi%20BSR%20Solar%2C%20I%27m%20interested%20in%20your%20solar%20solutions.%20Please%20share%20details."
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-now"
                className="group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl shadow-lg shadow-solar-deep/5 border border-solar-gray-100 hover:border-green-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <span className="text-sm font-bold text-solar-deep">WhatsApp Now</span>
                <span
                  className="text-xs text-solar-gold telugu"
                  style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
                >
                  వాట్సాప్ చేయండి
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-solar-deep/5 border border-solar-gray-100">
              <h3 className="text-xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-2">
                Send Us a Message
              </h3>
              <p
                className="text-sm text-solar-gold mb-6 telugu"
                style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
              >
                మాకు సందేశం పంపండి
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-solar-gray-600 mb-2">
                    Your Name / మీ పేరు
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-solar-gray-200 bg-solar-gray-50 text-solar-deep focus:border-solar-gold focus:ring-2 focus:ring-solar-gold/20 outline-none transition-all duration-300"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-solar-gray-600 mb-2">
                    Phone Number / ఫోన్ నంబర్
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-solar-gray-200 bg-solar-gray-50 text-solar-deep focus:border-solar-gold focus:ring-2 focus:ring-solar-gold/20 outline-none transition-all duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-solar-gray-600 mb-2">
                    Message / సందేశం
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-solar-gray-200 bg-solar-gray-50 text-solar-deep focus:border-solar-gold focus:ring-2 focus:ring-solar-gold/20 outline-none transition-all duration-300 resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="w-full py-4 bg-gradient-to-r from-solar-gold to-solar-yellow text-solar-deep font-bold text-base rounded-xl hover:shadow-lg hover:shadow-solar-gold/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  {isSubmitted ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent via WhatsApp!
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send via WhatsApp
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </span>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
