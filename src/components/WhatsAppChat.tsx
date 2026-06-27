"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export default function WhatsAppChat() {
  return (
    <motion.a
      href="https://wa.me/919999999999?text=Hello%20Desi%20Vibes%21%20I%27d%20like%20to%20make%20a%20reservation."
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-[10.5rem] right-6 z-50 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 flex items-center justify-center hover:bg-[#20BD5A] transition-colors"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.a>
  )
}
