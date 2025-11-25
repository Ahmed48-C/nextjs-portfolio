"use client"

import { motion } from "framer-motion"

/**
 * Loading Spinner Component
 *
 * A celestial-themed loading spinner for Suspense boundaries.
 * Features animated stars and cosmic elements.
 */
export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="relative">
        {/* Central star */}
        <motion.div
          className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            rotate: 360,
          }}
          transition={{
            scale: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
            rotate: { duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
          }}
        />

        {/* Orbiting particles */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
            style={{
              top: "50%",
              left: "50%",
              marginTop: -4,
              marginLeft: -4,
              transformOrigin: `${20 + i * 10}px center`,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 2 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </div>
  )
}
