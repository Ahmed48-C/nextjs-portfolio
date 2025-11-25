"use client"

import { Canvas } from "@react-three/fiber"
import { Stars, OrbitControls, Sphere } from "@react-three/drei"
import { Suspense, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"

/**
 * Animated Nebula Component
 *
 * Creates a slowly rotating nebula sphere with a custom shader material
 * that adds depth and visual interest to the background
 */
function Nebula() {
  const meshRef = useRef<THREE.Mesh>(null)

  // Rotate the nebula slowly
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.05
    }
  })

  return (
    <Sphere ref={meshRef} args={[30, 64, 64]} position={[0, 0, -50]}>
      <meshBasicMaterial color="#2E3A59" transparent opacity={0.2} wireframe />
    </Sphere>
  )
}

/**
 * Enhanced Particle Field Component
 *
 * Creates a 3D starfield with depth and parallax effects.
 * Includes a nebula backdrop and optimized rendering for performance.
 */
export function ParticleField() {
  return (
    <Canvas
      className="absolute inset-0 -z-10"
      camera={{ position: [0, 0, 1], fov: 75 }}
      dpr={[1, 2]} // Optimize for performance by limiting device pixel ratio
      performance={{ min: 0.5 }} // Reduce quality on low-end devices
    >
      <Suspense fallback={null}>
        {/* Main starfield with depth and parallax */}
        <Stars radius={300} depth={60} count={2000} factor={7} saturation={0.3} fade speed={0.5} />

        {/* Secondary smaller stars for depth */}
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={0.25} />

        {/* Distant nebula effect */}
        <Nebula />

        {/* Ambient light to ensure stars are visible */}
        <ambientLight intensity={0.1} />

        {/* Disable controls for better performance */}
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} enableDamping={false} />
      </Suspense>
    </Canvas>
  )
}
