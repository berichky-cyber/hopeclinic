"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { GraduationCap, HeartHandshake, Clock, Shield } from "lucide-react"

const trustIndicators = [
  { icon: GraduationCap, text: "Psychiatric Mental Health Nurse Practitioner (PMHNP)" },
  { icon: Clock, text: "5 years of experience" },
  { icon: HeartHandshake, text: "Patient-centered approach" },
  { icon: Shield, text: "Confidential & secure" },
]

export function Philosophy() {
  const { ref, isVisible } = useScrollAnimation(0.2)

  return (
    <section className="relative py-32 md:py-40 bg-secondary/30 overflow-hidden">
      {/* Organic wave divider at top */}
      <div className="absolute top-0 left-0 right-0 h-24 -translate-y-full">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 96L60 85.3C120 75 240 53 360 48C480 43 600 53 720 58.7C840 64 960 64 1080 58.7C1200 53 1320 43 1380 37.3L1440 32V96H1380C1320 96 1200 96 1080 96C960 96 840 96 720 96C600 96 480 96 360 96C240 96 120 96 60 96H0Z"
            fill="currentColor"
            className="text-secondary/30"
          />
        </svg>
      </div>

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-foreground tracking-tight text-balance">
              Meet your care philosophy
            </h2>

            <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Brian Richardson, PMHNP, founded Hope Clinic on a simple belief:
                that healing happens in relationship, not in rushed appointments
                or impersonal exchanges.
              </p>
              <p>
                With five years of experience in psychiatric mental health care,
                Brian Richardson brings both clinical expertise and a deeply
                human approach to care. Brian believes that every person&apos;s
                story deserves to be heard fully, and that true understanding
                takes time.
              </p>
              <p>
                This practice is built on listening first, diagnosing second,
                and always honoring the unique path each patient walks.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {trustIndicators.map((item, index) => (
                <div
                  key={item.text}
                  className={`flex items-center gap-3 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${600 + index * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon
                      className="w-5 h-5 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <span className="text-sm text-foreground">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Portrait Area */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent" />

              {/* Portrait placeholder with soft treatment */}
              <div className="relative aspect-[4/5] rounded-2xl bg-gradient-to-br from-secondary to-secondary/50 overflow-hidden">
                {/* Abstract representation instead of photo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                      <span className="font-serif text-5xl text-primary/60">
                        BR
                      </span>
                    </div>
                    <p className="font-serif text-2xl text-foreground">
                      Brian Richardson
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      PMHNP - BC
                    </p>
                  </div>
                </div>

                {/* Soft overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
