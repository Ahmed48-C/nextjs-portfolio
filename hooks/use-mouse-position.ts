"use client"

import { useState, useEffect } from "react"

/**
 * Custom hook to track mouse position
 *
 * Returns the current mouse position coordinates.
 * Handles cleanup on component unmount.
 *
 * @returns {Object} - The current mouse position {x, y}
 */
export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Handler to update mouse position
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    // Add event listener
    window.addEventListener("mousemove", updateMousePosition)

    // Initialize with center position for mobile devices
    if (typeof window !== "undefined") {
      setMousePosition({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      })
    }

    // Cleanup function
    return () => window.removeEventListener("mousemove", updateMousePosition)
  }, [])

  return mousePosition
}
