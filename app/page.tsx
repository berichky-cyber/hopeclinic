import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CareQualities } from "@/components/care-qualities"
import { About } from "@/components/about"
import { Philosophy } from "@/components/philosophy"
import { Services } from "@/components/services"
import { ReflectiveQuote } from "@/components/reflective-quote"
import { ForPatients } from "@/components/for-patients"
import { Process } from "@/components/process"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <CareQualities />
      <About />
      <Philosophy />
      <Services />
      <ReflectiveQuote />
      <ForPatients />
      <Process />
      <Contact />
      <Footer />
    </main>
  )
}
