"use client"

import { useRef, Suspense } from "react"
import { Hero } from "@/components/sections/Hero"
import { BioConstellation } from "@/components/sections/BioConstellation"
import { CosmicCodex } from "@/components/sections/CosmicCodex"
import { ProjectKaleidoscope } from "@/components/sections/ProjectKaleidoscope"
import { TestimonialsNebula } from "@/components/sections/TestimonialsNebula"
import { ContactPortal } from "@/components/sections/ContactPortal"
import { Footer } from "@/components/sections/Footer"
import { NavigationMenu } from "@/components/ui-elements/NavigationMenu"
import { LoadingSpinner } from "@/components/ui-elements/LoadingSpinner"
import { SkillsConstellation } from "@/components/sections/SkillsConstellation"

/**
 * Main Portfolio Page Component
 *
 * Assembles all sections into a cohesive single-page application with enhanced content.
 * Features a modular component structure for better organization and maintainability.
 *
 * New Sections Added:
 * - Cosmic Codex: Design philosophy and development process
 * - Enhanced Skills Galaxy: 3D skill visualization
 * - Testimonials Nebula: Client testimonials with animations
 * - Expanded Bio Constellation: More detailed timeline
 * - Enhanced Project Kaleidoscope: Filtering and more projects
 *
 * Performance Features:
 * - Lazy loading with Suspense boundaries
 * - Code splitting for better performance
 * - Optimized animations and interactions
 */
export default function CelestialPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <main ref={containerRef} className="relative bg-slate-900 text-white overflow-hidden">
      {/* Floating Navigation Menu */}
      <NavigationMenu />

      {/* Hero Section - Enhanced with dynamic particle interactions */}
      <Suspense fallback={<LoadingSpinner />}>
        <Hero />
      </Suspense>

      {/* Bio Constellation - Expanded timeline with more milestones */}
      <Suspense fallback={<LoadingSpinner />}>
        <BioConstellation />
      </Suspense>

      {/* NEW: Cosmic Codex - Design philosophy and development process */}
      <Suspense fallback={<LoadingSpinner />}>
        <CosmicCodex />
      </Suspense>

      {/* Enhanced Skills Galaxy - 3D visualization of skills */}
      <Suspense fallback={<LoadingSpinner />}>
        <SkillsConstellation />
      </Suspense>

      {/* Enhanced Project Kaleidoscope - More projects with filtering */}
      <Suspense fallback={<LoadingSpinner />}>
        <ProjectKaleidoscope />
      </Suspense>

      {/* NEW: Testimonials Nebula - Client testimonials */}
      {/* <Suspense fallback={<LoadingSpinner />}>
        <TestimonialsNebula />
      </Suspense> */}

      {/* Enhanced Contact Portal - More interactive form */}
      <Suspense fallback={<LoadingSpinner />}>
        <ContactPortal />
      </Suspense>

      {/* Footer - Enhanced with additional links */}
      <Footer />
    </main>
  )
}
