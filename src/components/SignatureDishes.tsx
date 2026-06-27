"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react"

interface Dish {
  name: string
  description: string
  price: string
  type: "veg" | "non-veg"
  color: string
}

const dishes: Dish[] = [
  {
    name: "Dal Makhani",
    description: "Slow-cooked black lentils in rich creamy gravy with aromatic spices",
    price: "₹349",
    type: "veg",
    color: "from-amber-900 to-amber-700",
  },
  {
    name: "Paneer Lababdar",
    description: "Cottage cheese cubes in a rich, creamy tomato-based gravy",
    price: "₹399",
    type: "veg",
    color: "from-green-900 to-green-700",
  },
  {
    name: "Dahi Kebab",
    description: "Crispy hung curd kebabs with a melt-in-mouth texture",
    price: "₹449",
    type: "veg",
    color: "from-yellow-900 to-yellow-700",
  },
  {
    name: "Amritsari Murgh Tikka",
    description: "Punjabi style chicken tikka marinated in spices and chargrilled",
    price: "₹499",
    type: "non-veg",
    color: "from-red-900 to-red-700",
  },
  {
    name: "Chicken Rara",
    description: "Minced chicken cooked in rich spicy gravy with bone-in pieces",
    price: "₹549",
    type: "non-veg",
    color: "from-orange-900 to-orange-700",
  },
  {
    name: "Butter Chicken",
    description: "Tender chicken in a silky tomato-butter gravy with cream",
    price: "₹529",
    type: "non-veg",
    color: "from-rose-900 to-rose-700",
  },
  {
    name: "Veg Biryani",
    description: "Fragrant basmati rice layered with mixed vegetables and saffron",
    price: "₹379",
    type: "veg",
    color: "from-teal-900 to-teal-700",
  },
  {
    name: "Garlic Naan",
    description: "Tandoor-baked soft bread topped with garlic and butter",
    price: "₹79",
    type: "veg",
    color: "from-stone-900 to-stone-700",
  },
  {
    name: "Gulab Jamun",
    description: "Deep-fried milk dumplings soaked in rose-scented sugar syrup",
    price: "₹199",
    type: "veg",
    color: "from-pink-900 to-pink-700",
  },
  {
    name: "Jal Jeera",
    description: "Refreshing traditional cumin-spiced drink with a tangy twist",
    price: "₹99",
    type: "veg",
    color: "from-lime-900 to-lime-700",
  },
]

export default function SignatureDishes() {
  const [filter, setFilter] = useState<"all" | "veg" | "non-veg">("all")

  const filtered = filter === "all" ? dishes : dishes.filter((d) => d.type === filter)

  return (
    <section id="menu" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/5 via-transparent to-[#1C1C1C]/5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            Signature Selection
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            Our <span className="text-[#D4AF37]">Signature Dishes</span>
          </h2>
          <p className="text-lg text-[var(--foreground)]/70 font-body max-w-2xl mx-auto">
            Crafted by master chefs using age-old recipes and the finest
            ingredients
          </p>
          <div className="flex items-center justify-center gap-2 mt-8">
            {(["all", "veg", "non-veg"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === f
                    ? "bg-[#D4AF37] text-[#1C1C1C] shadow-lg shadow-[#D4AF37]/20"
                    : "bg-[var(--card-bg)] text-[var(--foreground)]/60 border border-[var(--card-border)] hover:border-[#D4AF37]/30"
                }`}
              >
                {f === "all" ? "All" : f === "veg" ? "Vegetarian" : "Non-Vegetarian"}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((dish, i) => (
              <motion.div
                key={dish.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative bg-[var(--card-bg)] rounded-2xl border border-[var(--card-border)] overflow-hidden hover:shadow-xl hover:shadow-[#D4AF37]/10 hover:-translate-y-2 transition-all duration-500"
              >
                <div
                  className={`relative h-48 bg-gradient-to-br ${dish.color} flex items-center justify-center overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                  <span className="text-4xl font-heading font-bold text-white/30 select-none">
                    {dish.name.charAt(0)}
                  </span>
                  <span
                    className={`absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                      dish.type === "veg"
                        ? "bg-green-500/20 text-green-300"
                        : "bg-red-500/20 text-red-300"
                    }`}
                  >
                    {dish.type === "veg" ? "Veg" : "Non-Veg"}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-heading font-bold text-[var(--foreground)]">
                      {dish.name}
                    </h3>
                    <span className="text-lg font-bold text-[#D4AF37]">
                      {dish.price}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--foreground)]/60 font-body leading-relaxed mb-4 line-clamp-2">
                    {dish.description}
                  </p>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] font-medium text-sm hover:bg-[#D4AF37] hover:text-[#1C1C1C] transition-all duration-300 group/btn">
                    <ShoppingCart className="w-4 h-4" />
                    <span>Order Now</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
