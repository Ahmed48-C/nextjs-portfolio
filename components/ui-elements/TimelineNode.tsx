"use client"

import { motion } from "framer-motion"

/**
 * Enhanced Timeline Node Component
 *
 * Interactive node for the Bio Constellation timeline with enhanced data structure.
 * Displays a glowing point that expands to show milestone details on click.
 *
 * Props:
 * @param {Object} milestone - The milestone data (year, title, description, details, achievements, etc.)
 * @param {number} index - The index for staggered animations
 * @param {boolean} isOpen - Whether the node is open
 * @param {function} onToggle - Function to toggle the node
 */
export function TimelineNode({
  milestone,
  index,
  isOpen,
  onToggle,
  alignRight,
}: {
  milestone: {
    year: string
    title: string
    description: string
    details?: string
    type?: string
    icon?: string
    achievements?: string[]
  }
  index: number
  isOpen: boolean
  onToggle: () => void
  alignRight?: boolean
}) {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      {/* Interactive star node with pulsing animation */}
      <motion.button
        className="w-6 h-6 bg-yellow-400 rounded-full relative z-10 focus:outline-none focus:ring-2 focus:ring-yellow-200 flex items-center justify-center"
        whileHover={{ scale: 1.5 }}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`timeline-content-${index}`}
      >
        {/* Icon or default star */}
        {milestone.icon ? (
          <span className="text-xs">{milestone.icon}</span>
        ) : (
          <div className="w-2 h-2 bg-slate-900 rounded-full" />
        )}

        {/* Pulsing glow effect */}
        <motion.div
          className="absolute inset-0 bg-yellow-400 rounded-full"
          animate={{
            scale: [1, 1.8, 1],
            opacity: [1, 0.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        />

        {/* Inner glow */}
        <motion.div
          className="absolute inset-0 bg-yellow-300 rounded-full"
          animate={{
            scale: [0.8, 1, 0.8],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
          aria-hidden="true"
        />
      </motion.button>

      {/* Expanded content card with details */}
      <motion.div
        id={`timeline-content-${index}`}
        className={`absolute top-10 ${alignRight ? "right-0 left-auto" : "left-1/2 -translate-x-1/2"} bg-slate-800/95 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 min-w-80 max-w-[calc(100vw-2rem)] sm:max-w-sm shadow-xl shadow-slate-900/50 z-20`}
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{
          opacity: isOpen ? 1 : 0,
          y: isOpen ? 0 : -10,
          scale: isOpen ? 1 : 0.95,
          pointerEvents: isOpen ? "auto" : "none",
        }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
      >
        <motion.div
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-800/95 border-l border-t border-slate-700/50 rotate-45"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -4 }}
          transition={{ duration: 0.25 }}
          aria-hidden="true"
        />
        {/* Year badge */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
          {milestone.year}
        </div>

        {/* Content */}
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-3">
            {milestone.icon && <span className="text-lg">{milestone.icon}</span>}
            <h4 className="text-white font-bold text-lg">{milestone.title}</h4>
          </div>

          {milestone.type && (
            <div className="inline-block px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full mb-3 capitalize">
              {milestone.type}
            </div>
          )}

          <p className="text-slate-300 text-sm mb-4">{milestone.description}</p>

          {milestone.details && <p className="text-slate-400 text-xs mb-4 italic">{milestone.details}</p>}

          {milestone.achievements && milestone.achievements.length > 0 && (
            <div>
              <h5 className="text-yellow-400 text-sm font-semibold mb-2">Key Achievements:</h5>
              <ul className="space-y-1">
                {milestone.achievements.map((achievement, i) => (
                  <motion.li
                    key={i}
                    className="text-slate-300 text-xs flex items-start gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{
                      opacity: isOpen ? 1 : 0,
                      x: isOpen ? 0 : -10,
                    }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="w-1 h-1 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0" />
                    {achievement}
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Close button for accessibility */}
        {isOpen && (
          <button
            className="absolute top-3 right-3 text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center rounded-full hover:bg-slate-700/50 transition-colors"
            onClick={onToggle}
            aria-label="Close details"
          >
            ×
          </button>
        )}
      </motion.div>
    </motion.div>
  )
}
