"use client"

import { motion } from "framer-motion"
import {
  Utensils,
  Building2,
  Flame,
  Crown,
  BookOpen,
  Leaf,
  Users,
  PartyPopper,
} from "lucide-react"

const reasons = [
  { icon: Utensils, title: "Authentic North Indian Cuisine", desc: "Traditional recipes passed down through generations" },
  { icon: Building2, title: "Village Inspired Ambience", desc: "Rustic decor with modern luxury comforts" },
  { icon: Flame, title: "Live Tandoor Kitchen", desc: "Watch chefs prepare breads and kebabs" },
  { icon: Crown, title: "Premium Hospitality", desc: "Royal treatment from our trained staff" },
  { icon: BookOpen, title: "Traditional Recipes", desc: "Time-honoured cooking methods and spices" },
  { icon: Leaf, title: "Fresh Ingredients", desc: "Farm-sourced produce and premium spices" },
  { icon: Users, title: "Family Dining", desc: "Warm, welcoming space for all generations" },
  { icon: PartyPopper, title: "Private Celebrations", desc: "Customised menus for special occasions" },
]

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            Why Desi Vibes
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            Why <span className="text-[#D4AF37]">Choose Us</span>
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 font-body max-w-2xl mx-auto">
            We bring the soul of India to your plate with every dish we serve
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[#D4AF37]/30 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4AF37] group-hover:scale-110 transition-all duration-500">
                <item.icon className="w-7 h-7 text-[#D4AF37] group-hover:text-[#1C1C1C] transition-colors duration-500" />
              </div>
              <h3 className="text-lg font-heading font-bold text-[var(--foreground)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--foreground)]/60 font-body leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
