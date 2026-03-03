"use client"

import { useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef } from "react"
import {
  ExternalLink,
  Github,
  Layers,
  BrainCircuit,
  Smartphone,
  ShieldCheck,
  Salad,
} from "lucide-react"

type Category = "All" | "AI" | "Full Stack" | "Data Science" | "Mobile"

interface Project {
  title: string
  description: string
  tags: string[]
  icon: React.ElementType
  featured: boolean
  category: Category[]
  github?: string
  extraBadge?: string
}

const categories: Category[] = [
  "All",
  "AI",
  "Full Stack",
  "Data Science",
  "Mobile",
]

const projects: Project[] = [
  {
    title: "NutriAI - Dissertation Project",
    description:
      "AI-powered nutrition and health insight application integrating food recognition (CNN/TFLite), personalized goal tracking, sleep/water monitoring, and Firebase-backed user analytics to deliver real-time, data-driven wellbeing recommendations.",
    tags: ["Python", "TensorFlow", "Firebase", "Edge AI", "CNN", "TFLite"],
    icon: Salad,
    featured: true,
    category: ["AI", "Mobile"],
    github: "https://github.com/Ritz6533",
    extraBadge: "Dissertation",
  },
  {
    title: "AI Image Processing",
    description:
      "Fine-tuned Stable Diffusion generative models to produce high-quality images, optimizing inference performance and output consistency for real-world AI applications.",
    tags: ["Python", "Stable Diffusion", "ML", "AI"],
    icon: BrainCircuit,
    featured: false,
    category: ["AI"],
    github: "https://github.com/Ritz6533",
  },
  {
    title: "Android App Development",
    description:
      "Feature-rich Android app integrating Firebase, Google Maps, and secure authentication with real-time mapping and seamless user experience.",
    tags: ["Java", "Firebase", "Google Maps", "Android"],
    icon: Smartphone,
    featured: false,
    category: ["Mobile", "Full Stack"],
    github: "https://github.com/Ritz6533",
  },
  {
    title: "Warehouse Security Camera App",
    description:
      "Python-based security camera system for warehouse monitoring with motion detection to identify unauthorized access, capture images, and alert security personnel.",
    tags: ["Python", "Computer Vision", "Motion Detection"],
    icon: ShieldCheck,
    featured: false,
    category: ["AI", "Data Science"],
    github: "https://github.com/Ritz6533",
  },
  {
    title: "RDBMS in Oracle",
    description:
      "Designed and implemented a robust relational database with advanced queries, triggers, and functions, supported by detailed documentation and testing plans.",
    tags: ["Oracle", "SQL", "Database Design"],
    icon: Layers,
    featured: false,
    category: ["Data Science", "Full Stack"],
    github: "https://github.com/Ritz6533",
  },
]

export function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeFilter, setActiveFilter] = useState<Category>("All")

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter))

  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 inline-block font-mono text-sm text-primary">
            {"// Projects"}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
            Featured work
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            A selection of projects that showcase my expertise across AI, mobile
            development, and systems design.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 flex flex-wrap items-center justify-center gap-3"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? "border-primary/60 bg-primary/15 text-primary shadow-[0_0_16px_-4px] shadow-primary/25"
                  : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project, i) => {
              const Icon = project.icon
              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.08 * (i + 1) }}
                  className={`group relative flex flex-col overflow-hidden rounded-xl border transition-all duration-300 ${
                    project.featured
                      ? "border-primary/30 bg-card/60 shadow-[0_0_40px_-10px] shadow-primary/10 sm:col-span-2 lg:col-span-2"
                      : "border-border bg-card/50 hover:border-primary/40 hover:bg-card hover:shadow-[0_0_30px_-8px] hover:shadow-primary/15"
                  }`}
                >
                  {/* Top gradient bar */}
                  <div
                    className={`h-1 w-full ${
                      project.featured
                        ? "bg-gradient-to-r from-primary via-accent to-primary"
                        : "bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                    }`}
                  />

                  {/* Hover glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(600px at 50% 0%, oklch(0.7 0.25 270 / 0.08), transparent 70%)",
                    }}
                  />

                  <div className="relative flex flex-1 flex-col p-6">
                    {/* Header */}
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex rounded-lg bg-primary/10 p-2.5 text-primary">
                          <Icon size={20} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                            {project.title}
                          </h3>
                          {project.featured && (
                            <span className="mt-1 inline-block rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary">
                              Featured Project
                            </span>
                          )}
                        </div>
                      </div>
                      {project.extraBadge && (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                          {project.extraBadge}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    {/* Tags + Links */}
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-secondary px-2.5 py-1 font-mono text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex shrink-0 gap-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} on GitHub`}
                            className="inline-flex rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                          >
                            <Github size={16} />
                          </a>
                        )}
                        <span className="inline-flex rounded-md border border-border p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
                          <ExternalLink size={16} />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
