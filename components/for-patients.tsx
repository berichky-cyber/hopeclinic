"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Check } from "lucide-react"

export function ForPatients() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section className="relative py-32 md:py-40 bg-secondary/20 overflow-hidden">
      {/* Organic wave divider at top */}
      <div className="absolute top-0 left-0 right-0 h-24 -translate-y-full">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path 
            d="M0 32C120 53 240 75 360 80C480 85 600 75 720 69.3C840 64 960 64 1080 69.3C1200 75 1320 85 1380 90.7L1440 96V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0V32Z" 
            fill="currentColor" 
            className="text-background"
          />
        </svg>
      </div>

      <div ref={ref} className="max-w-4xl mx-auto px-6">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm tracking-[0.3em] text-primary uppercase">For You</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight text-balance">
            Is this the right fit?
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Hope Clinic is for adults seeking steady, thoughtful psychiatric care. 
            If you&apos;re looking for a practice that values depth over speed and 
            partnership over prescription, you may have found the right place.
          </p>
        </div>

        <div className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Good Fit Card */}
          <div className="p-10 rounded-3xl bg-card/60 backdrop-blur-sm border border-border/30 hover:border-primary/20 transition-all duration-500 hover:shadow-xl">
            <p className="font-serif text-2xl text-foreground mb-6">You might be a good fit if:</p>
            <ul className="space-y-4">
              {[
                "You want time to be heard, not rushed",
                "You value a collaborative approach to care",
                "You're seeking ongoing support, not quick fixes",
                "You appreciate a calm, unhurried environment",
              ].map((item, index) => (
                <li 
                  key={index} 
                  className={`flex items-start gap-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What to Expect Card */}
          <div className="p-10 rounded-3xl bg-card/60 backdrop-blur-sm border border-border/30 hover:border-primary/20 transition-all duration-500 hover:shadow-xl">
            <p className="font-serif text-2xl text-foreground mb-6">What to expect:</p>
            <ul className="space-y-4">
              {[
                "Longer appointments for real conversation",
                "A private, comfortable setting",
                "Clear communication, always",
                "Respect for your pace and boundaries",
              ].map((item, index) => (
                <li 
                  key={index} 
                  className={`flex items-start gap-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                  style={{ transitionDelay: `${600 + index * 100}ms` }}
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
