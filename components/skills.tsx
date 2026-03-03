"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface Skill {
  name: string
  category: "language" | "frontend" | "backend" | "aiml" | "tools"
}

const skills: Skill[] = [
  { name: "Python", category: "language" },
  { name: "Java", category: "language" },
  { name: "C++", category: "language" },
  { name: "SQL", category: "language" },
  { name: "PHP", category: "language" },
  { name: "React", category: "frontend" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS", category: "frontend" },
  { name: "WordPress", category: "frontend" },
  { name: "Oracle", category: "backend" },
  { name: "Firebase", category: "backend" },
  { name: "Docker", category: "backend" },
  { name: "TensorFlow", category: "aiml" },
  { name: "CNNs", category: "aiml" },
  { name: "TFLite", category: "aiml" },
  { name: "LLM Integration", category: "aiml" },
  { name: "Edge AI", category: "aiml" },
  { name: "Stable Diffusion", category: "aiml" },
  { name: "Git", category: "tools" },
  { name: "Android Studio", category: "tools" },
  { name: "Jupyter Notebook", category: "tools" },
  { name: "Tableau", category: "tools" },
  { name: "Adobe XD", category: "tools" },
]

const categoryConfig: Record<
  string,
  { label: string; color: string; glow: string }
> = {
  language: {
    label: "Languages",
    color: "border-primary/40 bg-primary/5 text-primary",
    glow: "hover:shadow-primary/20",
  },
  frontend: {
    label: "Frontend",
    color: "border-accent/40 bg-accent/5 text-accent",
    glow: "hover:shadow-accent/20",
  },
  backend: {
    label: "Backend & Data",
    color: "border-chart-3/40 bg-chart-3/5 text-chart-3",
    glow: "hover:shadow-chart-3/20",
  },
  aiml: {
    label: "AI / ML",
    color: "border-chart-4/40 bg-chart-4/5 text-chart-4",
    glow: "hover:shadow-chart-4/20",
  },
  tools: {
    label: "Tools",
    color: "border-muted-foreground/30 bg-muted-foreground/5 text-muted-foreground",
    glow: "hover:shadow-muted-foreground/10",
  },
}

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const grouped = Object.entries(categoryConfig).map(([key, config]) => ({
    ...config,
    key,
    items: skills.filter((s) => s.category === key),
  }))

  return (
    <section id="skills" className="relative px-6 py-24 md:py-32">
      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute top-1/2 left-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block font-mono text-sm text-primary">
            {"// Skills & Tech"}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
            My technical toolkit
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            Technologies and frameworks I use to bring ideas to life, from
            concept to deployment.
          </p>
        </motion.div>

        <div className="space-y-10">
          {grouped.map((group, groupIdx) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * groupIdx }}
            >
              <h3 className="mb-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((skill, i) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: 0.1 * groupIdx + 0.05 * i,
                    }}
                    className={`inline-flex rounded-lg border px-4 py-2 text-sm font-medium transition-all duration-300 hover:shadow-[0_0_16px_-4px] ${group.color} ${group.glow}`}
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
