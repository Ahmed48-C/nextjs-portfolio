"use client"

import { motion, useSpring, useTransform, useScroll } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { TimelineNode } from "@/components/ui-elements/TimelineNode"
import { SectionHeading } from "@/components/ui-elements/SectionHeading"
import { expandedTimeline, portfolioStats } from "@/lib/data"

/**
 * Enhanced Bio Constellation Section
 *
 * Displays an expanded timeline with more milestones including personal achievements,
 * educational background, and significant career experiences.
 *
 * Enhanced Features:
 * - More detailed timeline with additional milestones
 * - Enhanced visual connections between nodes
 * - Improved animations and interactions
 * - Better responsive design
 */
export function BioConstellation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Create smooth parallax effect
  const parallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), { stiffness: 100, damping: 30 })

  // State to store random values
  const [randomValues, setRandomValues] = useState<Array<{
    cx: number
    cy: number
    r: number
    opacity: number
    dur: number
    delay: number
  }>>([])

  // State to track the open node
  const [openNode, setOpenNode] = useState<number | null>(0) // Default to first node open

  // Generate random values once on the client side
  useEffect(() => {
    setRandomValues(
      Array.from({ length: 15 }, () => ({
        cx: Math.random() * 100,
        cy: Math.random() * 100,
        r: Math.random() * 3 + 1,
        opacity: Math.random() * 0.6 + 0.2,
        dur: Math.random() * 3 + 2,
        delay: Math.random() * 1,
      }))
    )
  }, [])

  return (
    <section id="bio" ref={containerRef} className="relative py-32 px-4" aria-labelledby="bio-heading">
      <motion.div className="max-w-7xl mx-auto" style={{ y: parallaxY }}>
        <SectionHeading id="bio-heading">Journey Through Time</SectionHeading>

        <motion.p
          className="text-xl text-slate-300 text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Follow my path through the cosmos of technology, from humble beginnings to stellar achievements.
        </motion.p>

        <div className="relative mt-24">
          {/* Enhanced constellation connecting lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <defs>
              <linearGradient id="enhancedLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F8C770" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#F8C770" stopOpacity="0.2" />
              </linearGradient>

              {/* Enhanced glow filter */}
              <filter id="enhancedGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>

              {/* Animated gradient for special connections */}
              <linearGradient id="animatedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F8C770" stopOpacity="0.8">
                  <animate attributeName="stop-opacity" values="0.8;0.3;0.8" dur="3s" repeatCount="indefinite" />
                </stop>
                <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.3">
                  <animate attributeName="stop-opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
                </stop>
              </linearGradient>
            </defs>

            {/* Main timeline connections */}
            {expandedTimeline.map(
              (_, index) =>
                index < expandedTimeline.length - 1 && (
                  <motion.line
                    key={`main-line-${index}`}
                    x1={`${((index + 1) * 100) / (expandedTimeline.length + 1)}%`}
                    y1="50%"
                    x2={`${((index + 2) * 100) / (expandedTimeline.length + 1)}%`}
                    y2="50%"
                    stroke="url(#enhancedLineGradient)"
                    strokeWidth="3"
                    filter="url(#enhancedGlow)"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, delay: index * 0.2, ease: "easeInOut" }}
                  />
                ),
            )}

            {/* Decorative constellation stars */}
            {randomValues.map(({ cx, cy, r, opacity, dur, delay }, i) => (
              <motion.circle
                key={`constellation-star-${i}`}
                cx={`${cx}%`}
                cy={`${cy}%`}
                r={r}
                fill="#F8C770"
                opacity={opacity}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity }}
                viewport={{ once: true }}
                transition={{ delay, duration: 0.8 }}
              >
                <animate
                  attributeName="opacity"
                  values="0.2;0.8;0.2"
                  dur={`${dur}s`}
                  repeatCount="indefinite"
                />
              </motion.circle>
            ))}

            {/* Nebula background effect */}
            <motion.ellipse
              cx="50%"
              cy="50%"
              rx="40%"
              ry="20%"
              fill="url(#animatedGradient)"
              opacity="0.1"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </svg>

          {/* Enhanced timeline nodes grid */}
          <div className="relative z-10">
            {/* Desktop layout */}
            <div className="hidden md:grid grid-cols-4 gap-8 items-center min-h-[300px]">
              {expandedTimeline.map((milestone, index) => (
                <div key={index} className="flex justify-center">
                  <TimelineNode 
                    milestone={milestone} 
                    index={index}
                    isOpen={openNode === index}
                    onToggle={() => setOpenNode(openNode === index ? null : index)}
                    alignRight={index % 4 === 3}
                  />
                </div>
              ))}
            </div>

            {/* Mobile layout */}
            <div className="md:hidden space-y-12">
              {expandedTimeline.map((milestone, index) => (
                <div key={index} className="flex justify-center">
                  <TimelineNode 
                    milestone={milestone} 
                    index={index}
                    isOpen={openNode === index}
                    onToggle={() => setOpenNode(openNode === index ? null : index)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline summary stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            { label: "Years of Experience", value: portfolioStats.yearsExperience, icon: "🚀" },
            { label: "Technologies Mastered", value: portfolioStats.technologiesMastered, icon: "⚡" },
            { label: "Major Milestones", value: expandedTimeline.length.toString(), icon: "🌟" },
            { label: "Continuous Learning", value: "∞", icon: "📚" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold text-yellow-400 mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
