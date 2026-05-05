"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

/* ============================================
   Testimonials — Premium customer feedback carousel
   ============================================ */

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Farm Owner, Piduguralla",
    content: "Excellent solar fencing service and quick installation. The team was very professional and the system works perfectly. Highly recommended!",
    contentTelugu: "అద్భుతమైన సోలార్ ఫెన్సింగ్ సేవ మరియు త్వరిత ఇన్‌స్టలేషన్. టీమ్ చాలా ప్రొఫెషనల్ మరియు సిస్టమ్ సంపూర్ణంగా పనిచేస్తుంది.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Homeowner, Palnadu",
    content: "Best investment for home security. The solar panel system is energy efficient and the customer support is excellent. Worth every penny!",
    contentTelugu: "ఇంటి భద్రత కోసం ఉత్తమ పెట్టుబడి. సోలార్ ప్యానెల్ సిస్టమ్ శక్తి సమర్థవంతమైనది మరియు కస్టమర్ సపోర్ట్ అద్భుతమైనది.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
  },
  {
    id: 3,
    name: "Suresh Rao",
    role: "Business Owner, Andhra Pradesh",
    content: "Professional team, reliable products, and affordable pricing. The installation was done on time without any hassle. Great experience overall!",
    contentTelugu: "ప్రొఫెషనల్ టీమ్, నమ్మదగిన ఉత్పత్తులు మరియు సరసమైన ధరలు. ఇన్‌స్టలేషన్ సమయానికి పూర్తయింది.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh",
  },
  {
    id: 4,
    name: "Divya Singh",
    role: "Farm Manager",
    content: "Outstanding service quality and technical expertise. The solar solutions have improved our farm's efficiency significantly. Highly satisfied!",
    contentTelugu: "అద్భుత సేవ నాణ్యత మరియు సాంకేతిక నైపుణ్యం. సోలార్ సమాధానాలు మా సంస్థ యొక్క సామర్థ్యను గణనీయంగా మెరుగుపరిచాయి.",
    rating: 5,
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Divya",
  },
];

const stats = [
  { label: "Projects Completed", value: "500+" },
  { label: "Happy Customers", value: "450+" },
  { label: "Years of Experience", value: "8+" },
  { label: "Average Rating", value: "4.9★" },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTelugu, setShowTelugu] = useState(false);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [autoplay]);

  const currentTestimonial = testimonials[currentIndex];

  const statVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: i * 0.1,
      },
    }),
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-solar-gray-50 to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-solar-gold/5 blur-3xl translate-x-1/2" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-solar-blue/5 blur-3xl -translate-x-1/2" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              variants={statVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="bg-white rounded-2xl p-6 text-center shadow-lg shadow-solar-deep/5 border border-solar-gray-100 hover:shadow-xl hover:shadow-solar-gold/10 transition-all duration-300"
            >
              <p className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-outfit)] text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-solar-gray-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-semibold text-solar-gold bg-solar-gold/10 rounded-full mb-4">
            Customer Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-outfit)] text-solar-deep mb-4">
            What Our
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-gold to-solar-yellow">
              {" "}Customers Say
            </span>
          </h2>
        </motion.div>

        {/* Testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          {/* Main testimonial card */}
          <div
            onMouseEnter={() => setAutoplay(false)}
            onMouseLeave={() => setAutoplay(true)}
            className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl shadow-solar-deep/10 border border-solar-gray-100 relative overflow-hidden"
          >
            {/* Quote mark */}
            <div className="absolute top-6 right-8 text-6xl text-solar-gold/10 font-serif">
              "
            </div>

            {/* Language toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowTelugu(!showTelugu)}
              className="absolute top-6 left-6 px-3 py-1 text-xs font-semibold rounded-full bg-solar-gold/10 text-solar-gold hover:bg-solar-gold/20 transition-colors"
            >
              {showTelugu ? "English" : "తెలుగు"}
            </motion.button>

            {/* Content */}
            <motion.div
              key={currentTestimonial.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mt-6"
            >
              <p className="text-lg sm:text-xl text-solar-gray-700 mb-6 leading-relaxed font-medium min-h-24">
                {showTelugu ? currentTestimonial.contentTelugu : currentTestimonial.content}
              </p>

              {/* Rating stars */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-solar-gold fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-bold text-solar-deep">{currentTestimonial.name}</p>
                  <p className="text-sm text-solar-gray-500">{currentTestimonial.role}</p>
                </div>
              </div>
            </motion.div>

            {/* Navigation dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index);
                    setAutoplay(false);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-solar-gold"
                      : "w-2.5 bg-solar-gray-300 hover:bg-solar-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Navigation arrows */}
            <div className="flex justify-between items-center absolute inset-y-0 px-4">
              <button
                onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-solar-gold/10 hover:bg-solar-gold/20 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-solar-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
                className="w-10 h-10 rounded-full bg-solar-gold/10 hover:bg-solar-gold/20 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-solar-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
