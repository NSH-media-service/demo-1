"use client"

import { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)
  const scaleY = useSpring(progress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(totalHeight > 0 ? window.scrollY / totalHeight : 0)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#6A1E1E] via-[#D4AF37] to-[#B85C38]"
      style={{ scaleX: scaleY }}
    />
  )
}
