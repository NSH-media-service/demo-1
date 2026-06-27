"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Globe, Image, MessageCircle } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#specials", label: "Specials" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#reservations", label: "Reservations" },
  { href: "#contact", label: "Contact" },
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="relative bg-[var(--footer-bg)] border-t border-white/5">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-2xl font-heading font-bold text-[#D4AF37] mb-4">
              Desi Vibes
            </h3>
            <p className="text-white/40 font-body text-sm leading-relaxed mb-6">
              Experience India&apos;s authentic flavours with traditional
              recipes, royal hospitality, and unforgettable dining experiences.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Image, href: "#", label: "Instagram" },
                { icon: Globe, href: "#", label: "Facebook" },
                { icon: MessageCircle, href: "#", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-[#D4AF37] hover:bg-white/10 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 font-body text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-3 text-white/40 font-body text-sm">
              <li>
                <span className="text-white/60">Mon - Fri</span>
                <br />
                11:00 AM - 11:00 PM
              </li>
              <li>
                <span className="text-white/60">Sat - Sun</span>
                <br />
                10:00 AM - 12:00 AM
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-heading font-bold text-white uppercase tracking-wider mb-4">
              Newsletter
            </h4>
            <p className="text-white/40 font-body text-sm mb-4">
              Subscribe for exclusive offers and updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#D4AF37]/50 transition-colors font-body"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2.5 rounded-lg bg-[#D4AF37] text-[#1C1C1C] hover:bg-[#E0C35A] transition-colors"
              >
                {subscribed ? (
                  <span className="text-sm">&#10003;</span>
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-white/30 font-body text-sm">
            &copy; {new Date().getFullYear()} Desi Vibes. All rights reserved.
            Crafted with love for authentic Indian cuisine.
          </p>
        </div>
      </div>
    </footer>
  )
}
