"use client"

import { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const springX = useSpring(0, { stiffness: 150, damping: 15 })
  const springY = useSpring(0, { stiffness: 150, damping: 15 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!visible) setVisible(true)
    }
    const leave = () => setVisible(false)
    const enter = () => setVisible(true)

    window.addEventListener("mousemove", move)
    document.addEventListener("mouseleave", leave)
    document.addEventListener("mouseenter", enter)

    springX.set(pos.x)
    springY.set(pos.y)

    return () => {
      window.removeEventListener("mousemove", move)
      document.removeEventListener("mouseleave", leave)
      document.removeEventListener("mouseenter", enter)
    }
  }, [pos.x, pos.y, springX, springY, visible])

  useEffect(() => {
    springX.set(pos.x)
    springY.set(pos.y)
  }, [pos.x, pos.y, springX, springY])

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference hidden lg:block"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    >
      <div className="w-6 h-6 rounded-full bg-[#D4AF37] -translate-x-1/2 -translate-y-1/2" />
    </motion.div>
  )
}
