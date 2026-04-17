"use client"

import Link from "next/link"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Footer() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <footer ref={ref} className="relative py-20 bg-secondary/30 border-t border-border/50">
      <div className="max-w-5xl mx-auto px-6">
        <div className={`grid md:grid-cols-3 gap-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div>
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl text-foreground">Hope Clinic</span>
            </Link>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Thoughtful psychiatric care with Brian Richardson, PMHNP. 
              Care at your pace.
            </p>
          </div>

          <div>
            <p className="font-medium text-foreground mb-4">Navigation</p>
            <div className="space-y-3">
              {[
                { label: "About", href: "#about" },
                { label: "Areas of Care", href: "#services" },
                { label: "Process", href: "#process" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="font-medium text-foreground mb-4">Contact</p>
            <div className="space-y-3 text-muted-foreground">
              <p>Available by appointment</p>
              <p className="text-foreground">info@hopeclinic.care</p>
            </div>
          </div>
        </div>

        <div className={`mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Hope Clinic. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
