"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Calendar, Clock, Users, MessageSquare, Send } from "lucide-react"

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="reservations" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#6A1E1E]/10 via-[#D4AF37]/5 to-[#6A1E1E]/10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            Reservations
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            Book Your <span className="text-[#D4AF37]">Table</span>
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 font-body max-w-2xl mx-auto">
            Reserve your experience at Desi Vibes
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <form
            onSubmit={handleSubmit}
            className="relative p-8 md:p-10 rounded-3xl bg-[var(--card-bg)] border border-[var(--card-border)] shadow-xl"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#6A1E1E]/5 pointer-events-none" />
            <div className="relative grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] placeholder:text-[var(--foreground)]/30 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] placeholder:text-[var(--foreground)]/30 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] placeholder:text-[var(--foreground)]/30 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  <Users className="w-4 h-4 inline mr-1" />
                  Guests
                </label>
                <select className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Date
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Time
                </label>
                <select className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body">
                  {[
                    "11:00 AM",
                    "12:00 PM",
                    "1:00 PM",
                    "2:00 PM",
                    "6:00 PM",
                    "7:00 PM",
                    "8:00 PM",
                    "9:00 PM",
                    "10:00 PM",
                  ].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[var(--foreground)]/80 mb-2 font-body">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Special Requests
                </label>
                <textarea
                  rows={3}
                  placeholder="Allergies, celebrations, preferences..."
                  className="w-full px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--card-border)] text-[var(--foreground)] placeholder:text-[var(--foreground)]/30 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all font-body resize-none"
                />
              </div>
              <div className="sm:col-span-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#D4AF37] text-[#1C1C1C] font-semibold rounded-xl text-base hover:shadow-lg hover:shadow-[#D4AF37]/25 transition-all duration-300"
                >
                  {submitted ? (
                    <>
                      <span>Booking Confirmed!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Confirm Reservation</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
