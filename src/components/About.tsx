"use client"

import { motion } from "framer-motion"
import { UtensilsCrossed, Leaf, Building2, Crown, Users } from "lucide-react"

const features = [
  { icon: UtensilsCrossed, label: "Authentic Recipes" },
  { icon: Leaf, label: "Fresh Ingredients" },
  { icon: Building2, label: "Village Theme" },
  { icon: Crown, label: "Luxury Dining" },
  { icon: Users, label: "Family Friendly" },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/5 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6A1E1E]/20 to-[#D4AF37]/20" />
              <div className="w-full h-full bg-gradient-to-br from-[#2D1810] to-[#1C1C1C] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-[#D4AF37]" />
                  </div>
                  <p className="text-white/60 font-body text-sm">
                    Village Inspired Luxury
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/20 backdrop-blur-sm flex items-center justify-center">
              <span className="text-3xl font-heading font-bold text-[#D4AF37]">
                25+
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-6">
              Our <span className="text-[#D4AF37]">Heritage</span>
            </h2>
            <p className="text-lg text-[var(--foreground)]/70 font-body leading-relaxed mb-8">
              We celebrate India&apos;s timeless culinary traditions with
              authentic recipes, handcrafted flavours, and warm hospitality
              inspired by rural India.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[#D4AF37]/30 transition-all duration-300 group"
                >
                  <feature.icon className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium text-[var(--foreground)]/80">
                    {feature.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
