"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Shield, Clock, Users, Leaf } from "lucide-react"

const qualities = [
  {
    icon: Shield,
    title: "Private",
    description: "A confidential space where your story remains yours. No judgment, no pressure.",
  },
  {
    icon: Clock,
    title: "Unhurried",
    description: "Appointments designed for depth. Real conversations take time.",
  },
  {
    icon: Users,
    title: "Collaborative",
    description: "You are the expert on your own life. We navigate this path together.",
  },
  {
    icon: Leaf,
    title: "Calm",
    description: "A practice built on stillness. Healing happens in peaceful moments.",
  },
]

export function CareQualities() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section className="relative py-32 md:py-40 bg-background overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />
      
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm tracking-[0.3em] text-primary uppercase">Philosophy</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight text-balance">
            What care should feel like
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {qualities.map((quality, index) => (
            <div
              key={quality.title}
              className={`group relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              {/* Glassmorphism Card */}
              <div className="relative p-8 rounded-3xl bg-card/50 backdrop-blur-sm border border-border/30 hover:border-primary/20 transition-all duration-500 hover:shadow-lg h-full">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <quality.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
                
                {/* Content */}
                <h3 className="font-serif text-2xl text-foreground mb-3">
                  {quality.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {quality.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
