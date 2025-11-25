"use client"

import { useState, useEffect } from "react"
import { motion, useSpring, useTransform, useScroll } from "framer-motion"
import { useRef } from "react"
import { ChevronDown } from "lucide-react"
import { codexItems } from "@/lib/data"
import { SectionHeading } from "@/components/ui-elements/SectionHeading"

/**
 * Cosmic Codex Section
 *
 * Showcases design philosophy, development process, and specialized technologies.
 * Features interactive expandable cards with detailed information.
 *
 * Content Areas:
 * - Design Philosophy
 * - Development Process
 * - Technology Specializations
 * - Core Values and Principles
 */
export function CosmicCodex() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const [expandedCard, setExpandedCard] = useState<string | null>(null)
  const [randomParticles, setRandomParticles] = useState<Array<{
    left: number
    top: number
    y: number
    opacity: number[]
    scale: number[]
    duration: number
    repeatDelay: number
  }>>([])

  // Create smooth parallax effect
  const parallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -150]), { stiffness: 100, damping: 30 })

  

  const toggleCard = (cardId: string) => {
    setExpandedCard(expandedCard === cardId ? null : cardId)
  }

  // Generate random values once on the client side
  useEffect(() => {
    setRandomParticles(
      Array.from({ length: 12 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        y: Math.random() * -50 - 20,
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0],
        duration: Math.random() * 4 + 3,
        repeatDelay: Math.random() * 3,
      }))
    )
  }, [])

  return (
    <section id="codex" ref={containerRef} className="relative py-32 px-4" aria-labelledby="codex-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {randomParticles.map(({ left, top, y, opacity, scale, duration, repeatDelay }, i) => (
          <motion.div
            key={`codex-particle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-yellow-400/20"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
            animate={{
              y,
              opacity,
              scale,
            }}
            transition={{
              duration,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div className="max-w-6xl mx-auto" style={{ y: parallaxY }}>
        <SectionHeading id="codex-heading">Cosmic Codex</SectionHeading>

        <motion.p
          className="text-xl text-slate-300 text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Explore the principles, processes, and philosophies that guide my work in the digital cosmos.
        </motion.p>

        {/* Interactive Codex Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {codexItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <motion.div
                className={`relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 cursor-pointer overflow-hidden ${
                  expandedCard === item.id ? "ring-2 ring-yellow-400/50" : ""
                }`}
                whileHover={{ scale: 1.02 }}
                onClick={() => toggleCard(item.id)}
                layout
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-5 group-hover:opacity-10 transition-opacity`}
                  aria-hidden="true"
                />

                {/* Icon */}
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </div>

                {/* Title and subtitle */}
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{item.subtitle}</p>

                {/* Description */}
                <p className="text-slate-300 text-sm mb-4">{item.description}</p>

                {/* Expand indicator */}
                <motion.div
                  className="flex items-center justify-between"
                  animate={{ opacity: expandedCard === item.id ? 0.8 : 1, scale: expandedCard === item.id ? 0.95 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-yellow-400 text-sm">
                    {expandedCard === item.id ? "Show less" : "Learn more"}
                  </span>
                  <ChevronDown className="w-4 h-4 text-yellow-400" />
                </motion.div>

                {/* Expanded content */}
                <motion.div
                  initial={false}
                  animate={{
                    height: expandedCard === item.id ? "auto" : 0,
                    opacity: expandedCard === item.id ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-slate-700/50 mt-4">
                    <ul className="space-y-2">
                      {item.details.map((detail, i) => (
                        <motion.li
                          key={i}
                          className="text-slate-300 text-sm flex items-center gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{
                            opacity: expandedCard === item.id ? 1 : 0,
                            x: expandedCard === item.id ? 0 : -10,
                          }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <div className="w-1 h-1 rounded-full bg-yellow-400" />
                          {detail}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
