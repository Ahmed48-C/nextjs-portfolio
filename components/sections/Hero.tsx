"use client"

import { motion } from "framer-motion"
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react"
import { useMousePosition } from "@/hooks/use-mouse-position"
import { ParticleField } from "@/components/ui-elements/ParticleField"
import { socialLinks } from "@/lib/data"

/**
 * Hero Section Component
 *
 * A full-viewport height section with a shader-driven background that responds to mouse/touch.
 * Features a central title, subtitle, social links, and a scroll indicator.
 *
 * Animations:
 * - Particle field background with stars
 * - Mouse-following radial gradient
 * - Staggered entrance animations for text elements
 * - Floating scroll indicator
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900/50 to-slate-900 overflow-hidden"
      aria-label="Introduction"
    >
      {/* Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-blue-400/10 to-purple-400/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        aria-hidden="true"
      />

      {/* Centered Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Title */}
        <motion.h1
          className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Ahmed Makie
        </motion.h1>

        {/* Subtitle */}  
        <motion.p
          className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Designing experiences where performance meets simplicity.
        </motion.p>

        {/* Social Links */}
        <motion.div
          className="flex gap-6 justify-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a
            href={socialLinks.github}
            className="p-3 bg-yellow-400/20 rounded-full border border-yellow-400/30 hover:bg-yellow-400/30 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
            aria-label="GitHub Profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-6 h-6 text-yellow-400" />
          </a>
          <a
            href={socialLinks.linkedin}
            className="p-3 bg-yellow-400/20 rounded-full border border-yellow-400/30 hover:bg-yellow-400/30 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
            aria-label="LinkedIn Profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-6 h-6 text-yellow-400" />
          </a>
          <a
            href={socialLinks.email}
            className="p-3 bg-yellow-400/20 rounded-full border border-yellow-400/30 hover:bg-yellow-400/30 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
            aria-label="Email Contact"
          >
            <Mail className="w-6 h-6 text-yellow-400" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        onClick={() => {
          document.getElementById("bio")?.scrollIntoView({ behavior: "smooth" })
        }}
        aria-label="Scroll down"
        role="button"
        tabIndex={0}
      >
        <ChevronDown className="w-8 h-8 text-yellow-400" />
      </motion.div>
    </section>
  )
}
