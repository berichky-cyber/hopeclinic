"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl md:text-2xl text-foreground tracking-tight">
              Hope Clinic
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#about"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              About
            </Link>
            <Link
              href="#services"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Areas of Care
            </Link>
            <Link
              href="#process"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Process
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium text-primary-foreground bg-primary px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors duration-300"
            >
              Get in Touch
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-6 border-t border-border/50 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-4">
              <Link
                href="#about"
                onClick={() => setIsOpen(false)}
                className="text-base text-muted-foreground hover:text-foreground transition-colors duration-300 py-2"
              >
                About
              </Link>
              <Link
                href="#services"
                onClick={() => setIsOpen(false)}
                className="text-base text-muted-foreground hover:text-foreground transition-colors duration-300 py-2"
              >
                Areas of Care
              </Link>
              <Link
                href="#process"
                onClick={() => setIsOpen(false)}
                className="text-base text-muted-foreground hover:text-foreground transition-colors duration-300 py-2"
              >
                Process
              </Link>
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-primary-foreground bg-primary px-5 py-3 rounded-full hover:bg-primary/90 transition-colors duration-300 text-center mt-2"
              >
                Get in Touch
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
