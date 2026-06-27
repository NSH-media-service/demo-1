"use client"

import { motion } from "framer-motion"

const experiences = [
  { title: "Charpai Seating", desc: "Traditional woven seating for an authentic village feel", emoji: "🛏️" },
  { title: "Clay Utensils", desc: "Handcrafted earthen pots that enhance flavour", emoji: "🏺" },
  { title: "Brass Serveware", desc: "Royal brass plates and bowls for dining", emoji: "🥘" },
  { title: "Rustic Walls", desc: "Village-inspired mud-plastered walls with murals", emoji: "🧱" },
  { title: "Live Music", desc: "Folk musicians playing traditional Indian instruments", emoji: "🎶" },
  { title: "Tandoor Kitchen", desc: "Open wood-fired tandoor for fresh breads and kebabs", emoji: "🔥" },
  { title: "Family Dining", desc: "Communal seating arrangements for group dining", emoji: "👨‍👩‍👧‍👦" },
  { title: "Warm Lighting", desc: "Soft lantern-lit ambience with floating diyas", emoji: "🪔" },
]

export default function Experience() {
  return (
    <section id="specials" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#6A1E1E]/10 via-[#D4AF37]/5 to-[#6A1E1E]/10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            The Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            Restaurant <span className="text-[#D4AF37]">Experience</span>
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 font-body max-w-2xl mx-auto">
            Every detail crafted to transport you to the heart of rural India
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {experiences.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="relative group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2D1810] to-[#1C1C1C] p-6 text-center border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="text-4xl block mb-3">{item.emoji}</span>
                <h3 className="text-sm md:text-base font-heading font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-white/50 font-body leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
