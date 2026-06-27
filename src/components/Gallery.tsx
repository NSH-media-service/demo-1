"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const images = [
  { id: 1, label: "Royal Dining Hall", color: "from-amber-900 to-amber-700" },
  { id: 2, label: "Traditional Decor", color: "from-red-900 to-red-700" },
  { id: 3, label: "Chef Special", color: "from-orange-900 to-orange-700" },
  { id: 4, label: "Village Ambience", color: "from-green-900 to-green-700" },
  { id: 5, label: "Live Tandoor", color: "from-yellow-900 to-yellow-700" },
  { id: 6, label: "Heritage Corner", color: "from-purple-900 to-purple-700" },
  { id: 7, label: "Family Celebrations", color: "from-pink-900 to-pink-700" },
  { id: 8, label: "Authentic Cuisine", color: "from-teal-900 to-teal-700" },
  { id: 9, label: "Evening Ambience", color: "from-indigo-900 to-indigo-700" },
  { id: 10, label: "Garden Dining", color: "from-lime-900 to-lime-700" },
  { id: 11, label: "Bar & Lounge", color: "from-rose-900 to-rose-700" },
  { id: 12, label: "Private Dining", color: "from-cyan-900 to-cyan-700" },
]

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)

  const currentIndex = selected !== null ? images.findIndex((img) => img.id === selected) : -1

  const goTo = (direction: "prev" | "next") => {
    if (currentIndex === -1) return
    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % images.length
        : (currentIndex - 1 + images.length) % images.length
    setSelected(images[newIndex].id)
  }

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/5 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            Our Gallery
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            Visual <span className="text-[#D4AF37]">Journey</span>
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 font-body max-w-2xl mx-auto">
            A glimpse into the world of Desi Vibes
          </p>
        </motion.div>

        <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setSelected(img.id)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group break-inside-avoid ${
                i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
              }`}
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${img.color} transition-transform duration-700 group-hover:scale-110`}
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="text-center p-4">
                  <p className="text-white font-heading font-bold text-lg">{img.label}</p>
                </div>
              </div>
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl group-hover:ring-[#D4AF37]/50 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelected(null)
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                goTo("prev")
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                goTo("next")
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full aspect-video rounded-2xl overflow-hidden"
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${
                  images.find((i) => i.id === selected)?.color || "from-gray-900 to-gray-700"
                }`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/60 font-heading text-2xl">
                    {images.find((i) => i.id === selected)?.label}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
