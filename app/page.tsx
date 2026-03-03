"use client"

import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Research } from "@/components/research"
import { Contact } from "@/components/contact"

function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </div>
  )
}

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />

      <SectionDivider />
      <About />

      <SectionDivider />
      <Projects />

      <SectionDivider />
      <Research />

      <SectionDivider />
      <Experience />

      <SectionDivider />
      <Skills />

      <Contact />
    </main>
  )
}
