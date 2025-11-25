"use client"

import type React from "react"

import { motion, useSpring, useTransform, useScroll } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { SectionHeading } from "@/components/ui-elements/SectionHeading"

/**
 * Contact Portal Section
 *
 * A minimalist contact form with glass-morphism backdrop and animations.
 *
 * Features:
 * - Glass-morphism design with backdrop blur
 * - Form validation with visual feedback
 * - Interactive button animations
 * - Parallax scrolling effect
 * - Floating particles in background
 */
export function ContactPortal() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Form state
  const [formState, setFormState] = useState({
    name: "",
    message: "",
  })

  // Form validation state
  const [touched, setTouched] = useState({
    name: false,
    message: false,
  })

  // State to store random values for floating particles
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
  const parallaxY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), { stiffness: 100, damping: 30 })

  // Generate random values once on the client side
  useEffect(() => {
    setRandomParticles(
      Array.from({ length: 15 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        y: Math.random() * -30 - 10,
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0],
        duration: Math.random() * 3 + 2,
        repeatDelay: Math.random() * 2,
      }))
    )
  }, [])

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `Message from ${formState.name}`;
    const body = encodeURIComponent(formState.message);

    window.location.href = `mailto:ahmedmaki791@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
  };

  // Mark field as touched on blur
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
  }

  // Validation checks
  const errors = {
    name: touched.name && formState.name.length < 2 ? "Name is required" : "",
    message: touched.message && formState.message.length < 10 ? "Message must be at least 10 characters" : "",
  }

  // Check if form is valid
  const isFormValid =
    !errors.name && !errors.message && formState.name && formState.message

  return (
    <section id="contact" ref={containerRef} className="relative py-32 px-4" aria-labelledby="contact-heading">
      {/* Decorative floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {randomParticles.map(({ left, top, y, opacity, scale, duration, repeatDelay }, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-2 h-2 rounded-full bg-yellow-400/30"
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

      <motion.div className="max-w-2xl mx-auto text-center" style={{ y: parallaxY }}>
        <SectionHeading id="contact-heading">Contact Portal</SectionHeading>

        {/* Contact form with glass-morphism effect */}
        <motion.div
          className="relative bg-slate-800/30 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 shadow-xl shadow-slate-900/20 overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          {/* Background glow effect */}
          <div
            className="absolute -top-20 -right-20 w-40 h-40 bg-yellow-400/10 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl"
            aria-hidden="true"
          />

          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            {/* Name field */}
            <div>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formState.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-6 py-4 bg-slate-900/50 border ${
                    errors.name ? "border-red-400/50" : "border-slate-700/50"
                  } rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400/50 transition-colors`}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="text-red-400 text-xs mt-1 text-left">
                    {errors.name}
                  </p>
                )}
              </div>
            </div>


            {/* Message field */}
            <div>
              <div className="relative">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-6 py-4 bg-slate-900/50 border ${
                    errors.message ? "border-red-400/50" : "border-slate-700/50"
                  } rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400/50 transition-colors resize-none`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="text-red-400 text-xs mt-1 text-left">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit button with animations */}
            <motion.button
              type="submit"
              className={`w-full py-4 bg-gradient-to-r ${
                isFormValid
                  ? "from-yellow-400 to-yellow-600 text-slate-900"
                  : "from-slate-700 to-slate-800 text-slate-400"
              } font-semibold rounded-xl transition-all duration-300 relative overflow-hidden`}
              whileHover={isFormValid ? { scale: 1.02 } : {}}
              whileTap={isFormValid ? { scale: 0.98 } : {}}
              disabled={!isFormValid}
            >
              {/* Button background animation */}
              {isFormValid && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-500"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    repeat: Number.POSITIVE_INFINITY,
                    duration: 2,
                    ease: "linear",
                  }}
                  style={{ opacity: 0.2 }}
                  aria-hidden="true"
                />
              )}

              <span className="relative z-10">Send Message</span>
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  )
}
