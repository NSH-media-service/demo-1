"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    text: "Absolutely divine! The Dal Makhani tastes just like my grandmother used to make. The village ambience is incredibly authentic.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Arjun Mehta",
    location: "Delhi",
    text: "A hidden gem! The butter chicken is the best I've had outside of Delhi. Royal hospitality at its finest.",
    rating: 5,
    initials: "AM",
  },
  {
    name: "Sarah Johnson",
    location: "New York",
    text: "An unforgettable dining experience. The tandoori breads, the decor, the music - everything is perfect.",
    rating: 5,
    initials: "SJ",
  },
  {
    name: "Rahul Verma",
    location: "Punjab",
    text: "Finally, a restaurant that does justice to Punjabi cuisine! The Amritsari tikka is outstanding.",
    rating: 5,
    initials: "RV",
  },
  {
    name: "Emily Chen",
    location: "Singapore",
    text: "The vegetarian thali is a masterpiece. Each dish tells a story. Highly recommend the Gulab Jamun!",
    rating: 5,
    initials: "EC",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const review = reviews[current]

  return (
    <section id="reviews" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/5 via-transparent to-[#1C1C1C]/5" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            What Our <span className="text-[#D4AF37]">Guests Say</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="relative p-8 md:p-12 rounded-3xl bg-[var(--card-bg)] border border-[var(--card-border)] shadow-xl"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#6A1E1E]/5 pointer-events-none" />
              <div className="relative">
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-[#D4AF37] text-xl">
                      &#9733;
                    </span>
                  ))}
                </div>
                <p className="text-lg md:text-xl text-[var(--foreground)]/80 font-body leading-relaxed mb-8 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B85C38] flex items-center justify-center text-white font-bold text-lg">
                    {review.initials}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-[var(--foreground)]">
                      {review.name}
                    </h4>
                    <p className="text-sm text-[var(--foreground)]/50 font-body">
                      {review.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                  i === current
                    ? "bg-[#D4AF37] w-8"
                    : "bg-[var(--foreground)]/20 hover:bg-[var(--foreground)]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
