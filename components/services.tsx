"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Brain, Pill, Heart, Moon } from "lucide-react"

const services = [
  {
    icon: Brain,
    title: "Psychiatric Evaluations",
    description:
      "A thorough, unhurried assessment to understand your unique experiences, concerns, and goals. We take the time to see the whole picture.",
  },
  {
    icon: Pill,
    title: "Medication Management",
    description:
      "Thoughtful, personalized guidance on medications when appropriate. We work together to find what supports your wellbeing.",
  },
  {
    icon: Heart,
    title: "Mood & Anxiety Care",
    description:
      "Support for depression, anxiety, and the many ways these can show up in daily life. Steady, compassionate care for the long road.",
  },
  {
    icon: Moon,
    title: "Sleep & Stress Support",
    description:
      "Addressing the cycles of poor sleep and chronic stress that affect so many aspects of health and happiness.",
  },
]

export function Services() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="services" className="relative py-32 md:py-40 bg-secondary/30 overflow-hidden">
      {/* Organic wave divider at top */}
      <div className="absolute top-0 left-0 right-0 h-24 -translate-y-full">
        <svg viewBox="0 0 1440 96" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path 
            d="M0 96L60 85.3C120 75 240 53 360 48C480 43 600 53 720 58.7C840 64 960 64 1080 58.7C1200 53 1320 43 1380 37.3L1440 32V96H1380C1320 96 1200 96 1080 96C960 96 840 96 720 96C600 96 480 96 360 96C240 96 120 96 60 96H0Z" 
            fill="currentColor" 
            className="text-secondary/30"
          />
        </svg>
      </div>

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm tracking-[0.3em] text-primary uppercase">Services</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight text-balance">
            Areas of care
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each area of focus is approached with patience, expertise, and 
            a commitment to understanding what will help you most.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Glassmorphism Card */}
              <div className="relative h-full p-10 rounded-3xl bg-card/60 backdrop-blur-sm border border-border/30 hover:border-primary/20 transition-all duration-500 hover:shadow-xl group-hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <service.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
