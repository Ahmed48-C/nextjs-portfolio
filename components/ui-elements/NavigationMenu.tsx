"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

/**
 * Floating Navigation Menu Component
 *
 * A floating navigation menu that appears on scroll and provides quick access to all sections.
 * Features smooth scrolling and active section highlighting.
 */
export function NavigationMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [isVisible, setIsVisible] = useState(false)

  const sections = [
    { id: "hero", label: "Home" },
    { id: "bio", label: "Journey" },
    { id: "codex", label: "Philosophy" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    // { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ]

  // Show navigation after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsVisible(scrollY > window.innerHeight * 0.3)

      // Update active section based on scroll position
      const sectionElements = sections.map((section) => ({
        id: section.id,
        element: document.getElementById(section.id),
      }))

      const currentSection = sectionElements.find((section) => {
        if (!section.element) return false
        const rect = section.element.getBoundingClientRect()
        return rect.top <= 100 && rect.bottom >= 100
      })

      if (currentSection) {
        setActiveSection(currentSection.id)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          className="fixed top-6 right-6 z-50"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
        >
          {/* Menu Toggle Button */}
          <motion.button
            className="w-12 h-12 bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-full flex items-center justify-center text-yellow-400 hover:bg-slate-700/80 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>

          {/* Navigation Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="absolute top-16 right-0 bg-slate-800/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 min-w-48"
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <ul className="space-y-2">
                  {sections.map((section, index) => (
                    <motion.li
                      key={section.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <button
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          activeSection === section.id
                            ? "bg-yellow-400/20 text-yellow-400"
                            : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                        }`}
                        onClick={() => scrollToSection(section.id)}
                      >
                        {section.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
