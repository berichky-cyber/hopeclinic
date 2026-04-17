"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const steps = [
  {
    number: "01",
    title: "Connect",
    description:
      "Reach out when you're ready. We'll have a brief conversation to understand what brought you here and answer any questions.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "Your first appointment is an unhurried space to share your story. We listen deeply to understand your unique situation and needs.",
  },
  {
    number: "03",
    title: "Ongoing Care",
    description:
      "Together, we develop a path forward. Regular appointments ensure you have consistent support as you grow and heal.",
  },
]

export function Process() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section id="process" className="relative py-32 md:py-40 bg-background overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm tracking-[0.3em] text-primary uppercase">Process</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight text-balance">
            How we begin
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A simple, gentle process designed to put you at ease.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className={`relative text-center md:text-left transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-px">
                  <div className={`h-full bg-gradient-to-r from-primary/30 to-transparent transition-all duration-1000 ${isVisible ? 'scale-x-100' : 'scale-x-0'}`} style={{ transitionDelay: `${800 + index * 200}ms`, transformOrigin: 'left' }} />
                </div>
              )}
              
              {/* Number */}
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/5 mb-6">
                <span className="font-serif text-4xl text-primary/40">
                  {step.number}
                </span>
              </div>
              
              <h3 className="font-serif text-2xl text-foreground mb-4">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
