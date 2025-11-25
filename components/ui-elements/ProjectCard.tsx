"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github, Calendar, Tag } from "lucide-react"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

/**
 * Enhanced Project Card Component with Kaleidoscope Effect
 *
 * Interactive card that displays project information with advanced hover effects.
 * Features a shattering animation on hover that reassembles on exit.
 *
 * Props:
 * @param {Object} project - The project data (title, description, technologies, etc.)
 * @param {number} index - The index for staggered animations
 */
export function ProjectCard({
  project,
  index,
}: {
  project: {
    id: string
    title: string
    description: string
    longDescription?: string
    category: string
    technologies: string[]
    images: string[]
    liveUrl?: string
    githubUrl?: string
    featured?: boolean
    year: string
  }
  index: number
}) {
  const [isHovered, setIsHovered] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Automatically cycle through images
  useEffect(() => {
    if (project.images && project.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % project.images.length)
      }, 3000) // Change image every 3 seconds

      return () => clearInterval(interval) // Cleanup interval on unmount
    }
  }, [project.images])

  useEffect(() => {
    if (isModalOpen) {
      const prev = document.documentElement.style.overflow
      document.documentElement.style.overflow = "hidden"
      return () => {
        document.documentElement.style.overflow = prev
      }
    }
  }, [isModalOpen])

  // Generate shard positions for the kaleidoscope effect
  const shards = [...Array(8)].map((_, i) => {
    const angle = (i / 8) * Math.PI * 2
    const distance = Math.random() * 30 + 20
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      rotate: Math.random() * 45 - 22.5,
      scale: Math.random() * 0.3 + 0.7,
      opacity: Math.random() * 0.5 + 0.5,
    }
  })

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.title} project details`}
      layout
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 p-6 h-[500px] transition-all duration-300 shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-yellow-400/10">
        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 z-20 bg-yellow-400 text-slate-900 px-2 py-1 rounded-full text-xs font-semibold">
            Featured
          </div>
        )}

        {/* Background gradient that animates on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-blue-600/10"
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0,
          }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        />

        {/* Kaleidoscope shard effect on hover */}
        <AnimatePresence>
          {isHovered && (
            <>
              {shards.map((shard, i) => (
                <motion.div
                  key={`shard-${i}`}
                  className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-blue-600/20 rounded-lg overflow-hidden"
                  initial={{
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                    opacity: 1,
                  }}
                  animate={{
                    x: shard.x,
                    y: shard.y,
                    rotate: shard.rotate,
                    scale: shard.scale,
                    opacity: shard.opacity,
                  }}
                  exit={{
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: 1,
                    opacity: 0,
                    transition: { duration: 0.3 },
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  aria-hidden="true"
                >
                  {/* Clone of content for shard effect */}
                  <div className="opacity-30 scale-90 blur-sm p-6">
                    <div className="w-full h-32 bg-gradient-to-br from-yellow-400/20 to-blue-600/20 rounded-lg mb-4 flex items-center justify-center">
                      <ExternalLink className="w-8 h-8 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  </div>
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Project image/icon */}
          <div className="w-full h-48 bg-gradient-to-br from-yellow-400/20 to-blue-600/20 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
            {project.images && project.images.length > 0 ? (
              <AnimatePresence mode="wait">
                <motion.img
                  key={1}
                  src={project.images[1]}
                  alt={`${project.title} - Image ${1 + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
            ) : (
              <ExternalLink className="w-8 h-8 text-yellow-400" />
            )}

            {/* Category badge */}
            <div className="absolute top-2 left-2 bg-slate-900/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-yellow-400 border border-yellow-400/30">
              {project.category}
            </div>
          </div>

          {/* Project details */}
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <div className="flex items-center gap-1 text-slate-400 text-sm">
                <Calendar className="w-3 h-3" />
                {project.year}
              </div>
            </div>

            <p className="text-slate-300 text-sm mb-4 line-clamp-3">{project.longDescription || project.description}</p>
          </div>

          {/* Technologies */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-3 h-3 text-yellow-400" />
              <span className="text-yellow-400 text-xs font-medium">Technologies</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies && project.technologies.length > 0 ? (
                project.technologies.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 bg-yellow-400/20 text-yellow-200 text-xs rounded-full border border-yellow-400/30"
                  >
                    {tech}
                  </span>
                ))
              ) : (
                <span className="px-2 py-1 bg-slate-600/20 text-slate-400 text-xs rounded-full">
                  No technologies listed
                </span>
              )}
              {project.technologies && project.technologies.length > 4 && (
                <span className="px-2 py-1 bg-slate-600/20 text-slate-400 text-xs rounded-full">
                  +{project.technologies.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 mt-auto">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-3 py-2 bg-yellow-400 text-slate-900 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-yellow-300 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ExternalLink className="w-3 h-3" />
                Live Demo
              </motion.a>
            )}

            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-3 py-2 bg-slate-700 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-slate-600 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Github className="w-3 h-3" />
                Code
              </motion.a>
            )}
          </div>

          
        </div>
      </div>

      {/* Hover overlay for additional info */}
      <AnimatePresence>
        {isHovered && !isModalOpen && (
          <motion.div
            className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm rounded-2xl p-8 flex flex-col justify-center"
            initial={{ opacity: 0 }}
            animate={{
              opacity: isHovered ? 1 : 0,
              pointerEvents: isHovered ? "auto" : "none",
            }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
            <p className="text-slate-300 text-sm mb-4">{project.longDescription || project.description}</p>

            <div className="space-y-3">
              <div>
                <span className="text-yellow-400 text-sm font-medium">Category: </span>
                <span className="text-white text-sm">{project.category}</span>
              </div>

              <div>
                <span className="text-yellow-400 text-sm font-medium">Year: </span>
                <span className="text-white text-sm">{project.year}</span>
              </div>

              {project.technologies && project.technologies.length > 0 && (
                <div>
                  <span className="text-yellow-400 text-sm font-medium">Tech Stack: </span>
                  <span className="text-white text-sm">{project.technologies.join(", ")}</span>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 mt-6">
              {/* Zoom Image button */}
              <button
                className="flex-1 px-4 py-2 bg-yellow-400 text-slate-900 rounded-lg font-medium hover:bg-yellow-300 transition-colors"
                onClick={() => {
                  setIsHovered(false)
                  setIsModalOpen(true)
                }}
                aria-label="Zoom in on project image"
              >
                Zoom Image
              </button>

              {/* Live Demo button */}
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 bg-yellow-400 text-slate-900 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-yellow-300 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ExternalLink className="w-3 h-3" />
                  Live Demo
                </motion.a>
              )}

              {/* Code button */}
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-slate-600 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Github className="w-3 h-3" />
                  Code
                </motion.a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      

      <Dialog
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open)
          setIsHovered(false) // always reset on open or close
        }}
      >
        <DialogContent className="max-w-[90vw] max-h-[90vh] w-[1920px] h-[992px] overflow-hidden bg-slate-800/95 p-6">
          {/* Invisible title for accessibility */}
          <DialogTitle>
            <VisuallyHidden>{project.title}</VisuallyHidden>
          </DialogTitle>
          
          <img
            src={project.images[currentImageIndex]}
            alt={`${project.title} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-contain"
          />
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
