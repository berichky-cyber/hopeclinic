"use client"

import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useEffect, useState } from "react"

export function ReflectiveQuote() {
  const { ref, isVisible } = useScrollAnimation(0.3)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section ref={ref} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${(scrollY - 1500) * 0.15}px)` }}
      >
        <Image
          src="/images/misty-lake.jpg"
          alt="Serene misty lake at dawn"
          fill
          className="object-cover scale-110"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 z-[1] bg-foreground/40" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/30 via-transparent to-background/30" />

      {/* Content */}
      <div className={`relative z-10 max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Decorative Quote Mark */}
        <div className="mb-8">
          <span className="font-serif text-8xl text-primary-foreground/20 leading-none">&ldquo;</span>
        </div>

        <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground leading-[1.3] tracking-tight text-balance">
          Healing is not a destination but a gentle unfolding, one moment of understanding at a time.
        </blockquote>

        {/* Decorative Line */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="w-16 h-px bg-primary-foreground/30" />
          <span className="text-sm tracking-[0.3em] text-primary-foreground/60 uppercase">Hope Clinic</span>
          <div className="w-16 h-px bg-primary-foreground/30" />
        </div>
      </div>
    </section>
  )
}
