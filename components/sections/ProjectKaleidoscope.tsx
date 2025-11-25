"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useSpring, useTransform, useScroll, AnimatePresence } from "framer-motion"
import { Filter, Search } from "lucide-react"
import { SectionHeading } from "@/components/ui-elements/SectionHeading"
import { ProjectCard } from "@/components/ui-elements/ProjectCard"
import { expandedProjects } from "@/lib/data"

/**
 * Enhanced Project Kaleidoscope Section
 *
 * Displays an expanded collection of projects with filtering capabilities.
 * Features advanced hover effects and project categorization.
 *
 * New Features:
 * - Project filtering by technology and type
 * - Search functionality
 * - Expanded project collection
 * - Enhanced project cards with more details
 * - Live project and source code links
 */
export function ProjectKaleidoscope() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const [selectedFilter, setSelectedFilter] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // State to store random values for background elements
  const [randomBackgroundElements, setRandomBackgroundElements] = useState<Array<{
    width: number
    height: number
    left: number
    top: number
  }>>([])

  // Create smooth parallax effect
  const parallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), { stiffness: 100, damping: 30 })

  // Generate random values once on the client side
  useEffect(() => {
    setRandomBackgroundElements(
      Array.from({ length: 8 }, () => ({
        width: Math.random() * 400 + 200,
        height: Math.random() * 400 + 200,
        left: Math.random() * 100,
        top: Math.random() * 100,
      }))
    )
  }, [])

  // Ensure expandedProjects is available and is an array
  const projects = expandedProjects || []

  // Get unique categories and technologies
  const categories = ["All", ...new Set(projects.map((project) => project.category))]
  const technologies = [...new Set(projects.flatMap((project) => project.technologies || []))]

  // Filter projects based on selected filter and search term
  const filteredProjects = projects.filter((project) => {
    const matchesFilter = selectedFilter === "All" || project.category === selectedFilter
    const matchesSearch =
      searchTerm === "" ||
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.technologies &&
        project.technologies.some((tech) => tech.toLowerCase().includes(searchTerm.toLowerCase())))

    return matchesFilter && matchesSearch
  })

  return (
    <section id="projects" ref={containerRef} className="relative py-32 px-4" aria-labelledby="projects-heading">
      {/* Enhanced background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {randomBackgroundElements.map(({ width, height, left, top }, i) => (
          <motion.div
            key={`kaleidoscope-shape-${i}`}
            className="absolute bg-gradient-to-br from-yellow-400/5 to-blue-600/5 rounded-full"
            style={{
              width,
              height,
              left: `${left}%`,
              top: `${top}%`,
            }}
            initial={{ scale: 0, opacity: 0, rotate: 0 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 360 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: i * 0.3 }}
          />
        ))}
      </div>

      <motion.div className="max-w-7xl mx-auto" style={{ y: parallaxY }}>
        <SectionHeading id="projects-heading">Project Kaleidoscope</SectionHeading>

        <motion.p
          className="text-xl text-slate-300 text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A showcase of handcrafted web experiences, powered by tech and design.
        </motion.p>

        {/* Search and Filter Controls */}
        <motion.div
          className="mb-12 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {/* Search Bar */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400/50 transition-colors"
            />
          </div>

          {/* Filter Toggle */}
          <div className="text-center">
            <motion.button
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white hover:bg-slate-700/50 transition-colors"
              onClick={() => setShowFilters(!showFilters)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Filter className="w-4 h-4" />
              Filters
              <motion.div animate={{ rotate: showFilters ? 180 : 0 }} transition={{ duration: 0.3 }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </motion.div>
            </motion.button>
          </div>

          {/* Filter Options */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 max-w-4xl mx-auto"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-lg font-semibold text-white mb-4">Filter by Category</h3>
                <div className="flex flex-wrap gap-3">
                  {categories.map((category) => (
                    <motion.button
                      key={category}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        selectedFilter === category
                          ? "bg-yellow-400 text-slate-900"
                          : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50"
                      }`}
                      onClick={() => setSelectedFilter(category)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {category}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Project Count */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-slate-400">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results Message */}
        {filteredProjects.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-24 h-24 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-yellow-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No projects found</h3>
            <p className="text-slate-400 mb-6">Try adjusting your search terms or filters.</p>
            <motion.button
              className="px-6 py-3 bg-yellow-400 text-slate-900 rounded-xl font-medium hover:bg-yellow-300 transition-colors"
              onClick={() => {
                setSearchTerm("")
                setSelectedFilter("All")
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Clear Filters
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
