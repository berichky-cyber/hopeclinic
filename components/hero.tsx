"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { FloatingParticles } from "./floating-particles"

export function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <Image
          src="/images/hero-nature.jpg"
          alt="Peaceful forest path with soft morning light"
          fill
          className="object-cover scale-110"
          priority
        />
      </div>

      {/* Layered Gradient Overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-background/70 via-background/30 to-background" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-background/40 via-transparent to-background/40" />
      
      {/* Warm Light Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] z-[2] opacity-40">
        <div className="absolute inset-0 bg-gradient-radial from-amber-100/30 via-transparent to-transparent blur-3xl" />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-[2]">
        <FloatingParticles />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Decorative Line */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-in fade-in duration-1000">
          <div className="w-12 h-px bg-primary/30" />
          <span className="text-sm tracking-[0.3em] text-muted-foreground uppercase">Hope Clinic</span>
          <div className="w-12 h-px bg-primary/30" />
        </div>

        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] tracking-tight text-balance animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          Care at a human pace
        </h1>
        
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500">
          Thoughtful psychiatric care that honors your time, your story, and your path toward healing.
        </p>

        {/* CTA Block with Glassmorphism */}
        <div className="mt-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
          <div className="inline-flex flex-col items-center p-8 rounded-3xl bg-card/60 backdrop-blur-md border border-border/50 shadow-xl">
            <Link
              href="#contact"
              className="group inline-flex items-center justify-center px-10 py-4 text-base font-medium text-primary-foreground bg-primary rounded-full hover:bg-primary/90 transition-all duration-500 shadow-lg hover:shadow-xl hover:scale-[1.02]"
            >
              <span>Request an appointment</span>
              <svg 
                className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              When you&apos;re ready
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-in fade-in duration-1000 delay-1000">
          <div className="flex flex-col items-center gap-2 text-muted-foreground/60">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-muted-foreground/40 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
