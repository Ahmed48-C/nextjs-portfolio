"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useSpring, useTransform, useScroll, AnimatePresence } from "framer-motion"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeading } from "@/components/ui-elements/SectionHeading"
import { testimonials } from "@/lib/data"

/**
 * Testimonials Nebula Section
 *
 * Displays client testimonials in a visually appealing carousel format.
 * Features floating testimonial cards with smooth transitions and animations.
 *
 * Features:
 * - Animated testimonial carousel
 * - Star ratings with animations
 * - Floating particle effects
 * - Auto-rotation with manual controls
 * - Responsive design
 */
export function TestimonialsNebula() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // State to store random values for floating particles
  const [randomParticles, setRandomParticles] = useState<Array<{
    left: number
    top: number
    y: number
    x: number
    opacity: number[]
    scale: number[]
    duration: number
    repeatDelay: number
  }>>([])

  // Create smooth parallax effect
  const parallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), { stiffness: 100, damping: 30 })

  // Generate random values once on the client side
  useEffect(() => {
    setRandomParticles(
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        y: Math.random() * -100 - 50,
        x: Math.random() * 40 - 20,
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0],
        duration: Math.random() * 6 + 4,
        repeatDelay: Math.random() * 3,
      }))
    )
  }, [])

  // Auto-rotation effect
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index)
    setIsAutoPlaying(false)
  }

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="relative py-32 px-4 overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      {/* Floating particles background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {randomParticles.map(({ left, top, y, x, opacity, scale, duration, repeatDelay }, i) => (
          <motion.div
            key={`testimonial-particle-${i}`}
            className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-yellow-400/30 to-blue-400/30"
            style={{
              left: `${left}%`,
              top: `${top}%`,
            }}
            animate={{
              y,
              x,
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
        <SectionHeading id="testimonials-heading">Testimonials Nebula</SectionHeading>

        <motion.p
          className="text-xl text-slate-300 text-center mb-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Voices from across the digital cosmos, sharing their experiences working with me.
        </motion.p>

        {/* Main testimonial display */}
        <div className="relative">
          <motion.div
            className="bg-slate-800/30 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Quote icon */}
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-8"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <Quote className="w-8 h-8 text-yellow-400" />
            </motion.div>

            {/* Testimonial content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
              >
                {/* Star rating */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial text */}
                <blockquote className="text-xl md:text-2xl text-white font-medium mb-8 leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>

                {/* Author info */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center text-slate-900 font-bold">
                    {testimonials[currentTestimonial].author.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="text-white font-semibold">{testimonials[currentTestimonial].author}</div>
                    <div className="text-slate-400 text-sm">{testimonials[currentTestimonial].role}</div>
                    <div className="text-yellow-400 text-sm">{testimonials[currentTestimonial].company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Navigation controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              className="w-12 h-12 bg-slate-800/50 border border-slate-700/50 rounded-full flex items-center justify-center text-yellow-400 hover:bg-slate-700/50 transition-colors"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? "bg-yellow-400" : "bg-slate-600"
                  }`}
                  onClick={() => goToTestimonial(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <motion.button
              className="w-12 h-12 bg-slate-800/50 border border-slate-700/50 rounded-full flex items-center justify-center text-yellow-400 hover:bg-slate-700/50 transition-colors"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Auto-play indicator */}
          <motion.div
            className="text-center mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <button
              className="text-slate-400 text-sm hover:text-yellow-400 transition-colors"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            >
              {isAutoPlaying ? "Auto-playing" : "Paused"} • Click to {isAutoPlaying ? "pause" : "resume"}
            </button>
          </motion.div>
        </div>

        {/* Testimonial stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { label: "Happy Clients", value: "50+", icon: "😊" },
            { label: "Projects Completed", value: "100+", icon: "🚀" },
            { label: "Average Rating", value: "4.9/5", icon: "⭐" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-yellow-400 mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
