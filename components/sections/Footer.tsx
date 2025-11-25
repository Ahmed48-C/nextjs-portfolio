"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"
import { useEffect, useState } from "react"
import { socialLinks } from "@/lib/data"

/**
 * Footer Component
 *
 * Displays copyright information and social links.
 * Features subtle animations and hover effects.
 */
export function Footer() {
  const currentYear = new Date().getFullYear()
  const [starPositions, setStarPositions] = useState<{ left: number; top: number }[]>([])

  // Generate random positions on client side
  useEffect(() => {
    setStarPositions(
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
      }))
    )
  }, [])

  return (
    <footer className="relative py-16 px-4 border-t border-slate-800">
      {/* Decorative stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {starPositions.map((pos, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute w-1 h-1 rounded-full bg-yellow-400/30"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.p
          className="text-slate-400 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          © {currentYear} Ahmed Makie. Designed for impact.
        </motion.p>

        <motion.div
          className="flex justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href={socialLinks.github}
            className="text-slate-400 hover:text-yellow-400 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50 rounded-full p-1"
            aria-label="GitHub Profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={socialLinks.linkedin}
            className="text-slate-400 hover:text-yellow-400 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50 rounded-full p-1"
            aria-label="LinkedIn Profile"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={socialLinks.email}
            className="text-slate-400 hover:text-yellow-400 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50 rounded-full p-1"
            aria-label="Email Contact"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Back to top button */}
        <motion.button
          className="mt-8 text-yellow-400 text-sm flex items-center gap-2 mx-auto hover:text-yellow-300 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-400/50 rounded-full px-3 py-1"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whileHover={{ y: -3 }}
          whileTap={{ y: 0 }}
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </motion.button>
      </div>
    </footer>
  )
}
