"use client"

import { useState, useEffect } from "react"

/**
 * Custom hook for responsive media queries
 *
 * Returns whether the current viewport matches the provided media query.
 * Updates automatically when the viewport size changes.
 *
 * @param {string} query - The media query to check against (e.g., '(min-width: 768px)')
 * @returns {boolean} - Whether the media query matches
 */
export function useMediaQuery(query: string): boolean {
  // Default to false on the server or during initial client render
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    // Create media query list
    const media = window.matchMedia(query)

    // Set initial value
    setMatches(media.matches)

    // Define listener function
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches)
    }

    // Add listener for changes
    media.addEventListener("change", listener)

    // Cleanup function
    return () => media.removeEventListener("change", listener)
  }, [query])

  return matches
}
