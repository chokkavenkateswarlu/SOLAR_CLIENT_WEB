"use client";

import { motion } from "framer-motion";

/* ============================================
   Footer — Business info and copyright
   ============================================ */

const footerLinks = {
  services: [
    "Solar Fencing",
    "Solar Water Heaters",
    "Solar Street Lights",
    "Farm Security",
    "Home Protection",
  ],
  quickLinks: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Our Work", href: "#work" },
    { label: "Contact Us", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-solar-deep text-white overflow-hidden">
      {/* Gradient top border */}
      <div className="h-1 bg-gradient-to-r from-solar-gold via-solar-yellow to-solar-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-solar-gold to-solar-yellow" />
                <svg viewBox="0 0 40 40" className="relative w-10 h-10" fill="none">
                  <circle cx="20" cy="20" r="8" fill="#0f2447" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <line
                      key={angle}
                      x1="20"
                      y1="20"
                      x2={20 + 14 * Math.cos((angle * Math.PI) / 180)}
                      y2={20 + 14 * Math.sin((angle * Math.PI) / 180)}
                      stroke="#0f2447"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ))}
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold font-[family-name:var(--font-outfit)]">
                  BSR <span className="text-solar-gold">Solar</span>
                </span>
                <span className="block text-[10px] text-solar-gray-400 tracking-widest uppercase">
                  Security Systems
                </span>
              </div>
            </div>
            <p className="text-sm text-solar-gray-400 leading-relaxed mb-4">
              Protecting farms, homes, and businesses across Andhra Pradesh with reliable solar security solutions.
            </p>
            <p
              className="text-sm text-solar-gold/60 telugu"
              style={{ fontFamily: "'Noto Sans Telugu', sans-serif" }}
            >
              ఆంధ్రప్రదేశ్ అంతటా సోలార్ భద్రతా పరిష్కారాలు.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-solar-gray-300 mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-solar-gray-400 hover:text-solar-gold transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-solar-gray-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-solar-gray-400 hover:text-solar-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-solar-gray-300 mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-solar-gray-400">
              <p>
                Piduguralla, Palnadu District,
                <br />
                Andhra Pradesh - 522413
              </p>
              <div className="space-y-1">
                <a href="tel:7075228198" className="block hover:text-solar-gold transition-colors">
                  📞 7075228198 (P. Gopi)
                </a>
                <a href="tel:8978435530" className="block hover:text-solar-gold transition-colors">
                  📞 8978435530 (B. Srinivasa Rao)
                </a>
              </div>
            </div>

            {/* Social / WhatsApp */}
            <div className="mt-4">
              <a
                href="https://wa.me/917075228198?text=Hi%20BSR%20Solar%2C%20I%27m%20interested%20in%20your%20solar%20solutions."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 text-sm font-medium rounded-full hover:bg-green-500/30 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-solar-gray-500">
            © {new Date().getFullYear()} BSR Solar Security Systems. All rights reserved.
          </p>
          <p className="text-xs text-solar-gray-600">
            Powering Protection Across Andhra Pradesh ⚡
          </p>
        </div>
      </div>
    </footer>
  );
}
