"use client"

import { useState, useEffect } from "react"
import { motion, useSpring, useTransform, useScroll } from "framer-motion"
import { useRef } from "react"
import { SectionHeading } from "@/components/ui-elements/SectionHeading"
import { skillsData, portfolioStats } from "@/lib/data"

/**
 * Simplified Skills Constellation Section
 *
 * Displays skills in a clean grid layout with interactive cards.
 * Features skill levels, categories, and detailed information on hover.
 *
 * Simplified Features:
 * - Clean grid layout
 * - Skill level indicators
 * - Category grouping
 * - Hover effects with details
 * - Responsive design
 */
export function SkillsConstellation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const [selectedCategory, setSelectedCategory] = useState("All")
  const [starPositions, setStarPositions] = useState<{ left: number; top: number }[]>([])

  // Create smooth parallax effect
  const parallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), { stiffness: 100, damping: 30 })

  // Get unique categories
  const categories = ["All", ...new Set(skillsData.map((skill) => skill.category))]

  // Filter skills by category
  const filteredSkills =
    selectedCategory === "All" ? skillsData : skillsData.filter((skill) => skill.category === selectedCategory)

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
    <section id="skills" ref={containerRef} className="relative py-32 px-4" aria-labelledby="skills-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {starPositions.map((pos, i) => (
          <motion.div
            key={`skill-star-${i}`}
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

      <motion.div className="max-w-6xl mx-auto" style={{ y: parallaxY }}>
        <SectionHeading id="skills-heading">Skills Constellation</SectionHeading>

        <motion.p
          className="text-xl text-slate-300 text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A collection of technologies and expertise I've mastered throughout my journey.
        </motion.p>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-yellow-400 text-slate-900 shadow-lg shadow-yellow-400/25"
                  : "bg-slate-800/50 text-slate-300 border border-slate-700/50 hover:bg-slate-700/50 hover:border-yellow-400/30"
              }`}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" layout>
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              layout
            >
              <motion.div
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 h-full transition-all duration-300 hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-400/10"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                {/* Skill Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: skill.color }} aria-hidden="true" />
                  <span className="text-xs text-slate-400 bg-slate-700/50 px-2 py-1 rounded-full">
                    {skill.category}
                  </span>
                </div>

                {/* Skill Name */}
                <h3 className="text-xl font-bold text-white mb-3">{skill.name}</h3>

                {/* Skill Level */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-slate-400">Proficiency</span>
                    <span className="text-sm text-yellow-400 font-medium">{skill.level}/5</span>
                  </div>
                  <div className="w-full bg-slate-700/50 rounded-full h-2">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(skill.level / 5) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </div>

                {/* Skill Description */}
                <p className="text-slate-300 text-sm mb-4 line-clamp-3">{skill.description}</p>

                {/* Experience Highlights */}
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-yellow-400 uppercase tracking-wide">Key Experience</h4>
                  <ul className="space-y-1">
                    {skill.highlights.slice(0, 4).map((highlight, i) => (
                      <li key={i} className="text-slate-300 text-xs flex items-start gap-2">
                        <div className="w-1 h-1 rounded-full bg-yellow-400 mt-1.5 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {[
            { label: "Total Skills", value: skillsData.length.toString(), icon: "⚡" },
            { label: "Categories", value: categories.length - 1, icon: "📂" },
            { label: "Expert Level", value: skillsData.filter((s) => s.level >= 4).length, icon: "🌟" },
            { label: "Years Experience", value: portfolioStats.yearsExperience, icon: "🚀" },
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
