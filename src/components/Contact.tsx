"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, Globe, Image, MessageCircle } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#D4AF37] font-body text-sm tracking-[0.2em] uppercase font-medium">
            Get in Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[var(--foreground)] mt-4 mb-4">
            Contact <span className="text-[#D4AF37]">Us</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
              <div>
                <h4 className="font-heading font-bold text-[var(--foreground)] mb-1">Address</h4>
                <p className="text-[var(--foreground)]/60 font-body">
                  42, Heritage Village Lane, Sector 29,<br />
                  Gurugram, Haryana 122001, India
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-start gap-4">
              <Phone className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
              <div>
                <h4 className="font-heading font-bold text-[var(--foreground)] mb-1">Phone</h4>
                <p className="text-[var(--foreground)]/60 font-body">
                  +91 99999 99999
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-start gap-4">
              <Mail className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
              <div>
                <h4 className="font-heading font-bold text-[var(--foreground)] mb-1">Email</h4>
                <p className="text-[var(--foreground)]/60 font-body">
                  hello@desivibes.in
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-start gap-4">
              <Clock className="w-6 h-6 text-[#D4AF37] shrink-0 mt-1" />
              <div>
                <h4 className="font-heading font-bold text-[var(--foreground)] mb-1">Working Hours</h4>
                <p className="text-[var(--foreground)]/60 font-body">
                  Mon - Fri: 11:00 AM - 11:00 PM
                  <br />
                  Sat - Sun: 10:00 AM - 12:00 AM
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Image, href: "#", label: "Instagram" },
                { icon: Globe, href: "#", label: "Facebook" },
                { icon: MessageCircle, href: "#", label: "Twitter" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-12 h-12 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center justify-center text-[var(--foreground)]/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden border border-[var(--card-border)] h-[400px] lg:h-auto bg-gradient-to-br from-[#2D1810] to-[#1C1C1C] flex items-center justify-center"
          >
            <div className="text-center p-8">
              <MapPin className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
              <p className="text-white/60 font-body">Interactive Map</p>
              <p className="text-white/40 text-sm font-body mt-2">Sector 29, Gurugram</p>
              <a
                href="https://maps.google.com/?q=42+Heritage+Village+Lane+Sector+29+Gurugram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-6 py-2 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-medium hover:bg-[#D4AF37]/20 transition-colors"
              >
                Open in Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
