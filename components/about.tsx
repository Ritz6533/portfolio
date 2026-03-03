"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  GraduationCap,
  Brain,
  Briefcase,
  BookOpen,
} from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "First Class Honours",
    description:
      "BSc Computing (Software Engineering), University of Northampton with merit-based international scholarship.",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Published researcher in Edge-Cloud AI Architecture. Expertise in CNNs, TFLite, LLM Integration, and Edge AI.",
  },
  {
    icon: Briefcase,
    title: "Industry Experience",
    description:
      "Worked with NHS, British Airways, and Lloyds Banking Group on data science and Agile software delivery.",
  },
  {
    icon: BookOpen,
    title: "Published Researcher",
    description:
      "Authored NutriAI: A Partitioned Edge-Cloud AI Architecture on TechRxiv, demonstrating privacy-preserving mHealth solutions.",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block font-mono text-sm text-primary">
            {"// About Me"}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
            Building the future with code & AI
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
            I'm a First Class Software Engineering graduate passionate about
            leveraging AI and Machine Learning to build intelligent, scalable
            systems. From research publications to production-grade applications,
            I thrive at the intersection of theory and practice.
          </p>
        </motion.div>

        {/* Highlights grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className="group rounded-xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card hover:shadow-[0_0_30px_-8px] hover:shadow-primary/15"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-2.5 text-primary transition-all duration-300 group-hover:bg-primary/20 group-hover:shadow-[0_0_12px_-2px] group-hover:shadow-primary/30">
                <item.icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
