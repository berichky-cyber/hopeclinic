"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function About() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section id="about" className="relative py-32 md:py-40 bg-background overflow-hidden">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm tracking-[0.3em] text-primary uppercase">About</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight text-balance">
            A different kind of care
          </h2>
        </div>

        <div className={`grid md:grid-cols-2 gap-16 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Hope Clinic, we believe healing begins with being truly heard. 
              Brian Richardson, PMHNP, brings five years of experience in psychiatric mental health care, 
              grounded in a philosophy that prioritizes connection over convenience.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This isn&apos;t a practice built on rushed appointments or 
              one-size-fits-all solutions. Every person who walks through our doors 
              receives the time and attention their story deserves.
            </p>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              We understand that seeking help takes courage. Our approach centers 
              on creating a space where you feel safe to explore what&apos;s weighing 
              on you, without judgment or pressure.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Care at your pace. Conversations that matter. A partnership built 
              on trust.
            </p>
          </div>
        </div>

        {/* Values with enhanced styling */}
        <div className={`mt-24 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Listening", description: "Because your story matters more than a checklist" },
              { title: "Time", description: "Appointments that allow for real conversation" },
              { title: "Trust", description: "A partnership that grows with you" },
            ].map((value, index) => (
              <div 
                key={value.title}
                className={`text-center p-8 rounded-3xl bg-secondary/30 transition-all duration-700 hover:bg-secondary/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <p className="font-serif text-3xl text-foreground mb-3">{value.title}</p>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
