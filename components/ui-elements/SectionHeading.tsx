"use client"

import type React from "react"

import { motion } from "framer-motion"

/**
 * Section Heading Component
 *
 * Consistent heading style for all sections with animation.
 *
 * Props:
 * @param {string} id - The heading ID for accessibility
 * @param {React.ReactNode} children - The heading text content
 */
export function SectionHeading({
  id,
  children,
}: {
  id?: string
  children: React.ReactNode
}) {
  return (
    <motion.h2
      id={id}
      className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
    >
      {children}

      {/* Decorative underline */}
      <motion.span
        className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-yellow-400/80 to-yellow-400/20 rounded-full"
        style={{ width: "60px" }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3 }}
        aria-hidden="true"
      />

      {/* Decorative glow */}
      <motion.span
        className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 h-1 bg-yellow-400/30 rounded-full blur-sm"
        style={{ width: "100px" }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.4 }}
        aria-hidden="true"
      />
    </motion.h2>
  )
}
