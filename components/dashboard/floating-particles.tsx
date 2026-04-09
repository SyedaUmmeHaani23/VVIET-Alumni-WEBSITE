"use client"

import { useEffect, useRef } from "react"

interface FloatingParticlesProps {
  color: string
  count?: number
}

export function FloatingParticles({ color, count = 20 }: FloatingParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particles: HTMLDivElement[] = []

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div")
      const size = Math.random() * 4 + 2
      const left = Math.random() * 100
      const delay = Math.random() * 15
      const duration = Math.random() * 15 + 15

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${left}%;
        bottom: -10px;
        opacity: 0;
        pointer-events: none;
        animation: float-particle ${duration}s ${delay}s linear infinite;
      `
      container.appendChild(particle)
      particles.push(particle)
    }

    return () => {
      particles.forEach((p) => p.remove())
    }
  }, [color, count])

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  )
}

interface FloatingOrbsProps {
  colors: string[]
}

export function FloatingOrbs({ colors }: FloatingOrbsProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {colors.map((color, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-[0.07] blur-3xl"
          style={{
            background: color,
            width: `${200 + i * 100}px`,
            height: `${200 + i * 100}px`,
            top: `${10 + i * 25}%`,
            left: `${5 + i * 30}%`,
            animation: `float-gentle ${8 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}
    </div>
  )
}
