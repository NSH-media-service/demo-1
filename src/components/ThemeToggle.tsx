"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Sun, Moon } from "lucide-react"

export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const isDark = stored === "dark" || (!stored && prefersDark)
    setDark(isDark)
    document.documentElement.classList.toggle("dark", isDark)
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("theme", next ? "dark" : "light")
  }

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-24 right-6 z-50 w-12 h-12 rounded-full bg-[var(--card-bg)] border border-[var(--card-border)] shadow-lg flex items-center justify-center text-[var(--foreground)] hover:border-[#D4AF37]/30 transition-all"
      aria-label="Toggle theme"
    >
      {dark ? (
        <Sun className="w-5 h-5 text-[#D4AF37]" />
      ) : (
        <Moon className="w-5 h-5 text-[#6A1E1E]" />
      )}
    </motion.button>
  )
}
