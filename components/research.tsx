"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { FileText, ExternalLink, HardDrive, Users, Cpu } from "lucide-react"

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1500
          const steps = 40
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

const stats = [
  {
    icon: HardDrive,
    label: "Memory Footprint",
    value: 88,
    suffix: " MB",
    hasCounter: true,
  },
  {
    icon: Users,
    label: "Study Participants",
    value: 20,
    suffix: "",
    hasCounter: true,
  },
  {
    icon: Cpu,
    label: "Architecture",
    text: "Edge-Cloud Hybrid",
    hasCounter: false,
  },
]

export function Research() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="research" className="relative px-6 py-24 md:py-32">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute top-1/3 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-6xl" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="inline-block font-mono text-sm text-primary">
              {"// Research & Publications"}
            </span>
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary">
              Published Author
            </span>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
            Academic contributions
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted-foreground">
            Bridging Edge Intelligence with Cloud-Scale Reasoning
          </p>
        </motion.div>

        {/* Publication card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="group relative overflow-hidden rounded-2xl border border-primary/25 bg-card/60 shadow-[0_0_50px_-12px] shadow-primary/10"
        >
          {/* Top gradient */}
          <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary" />

          <div className="p-6 sm:p-8 md:p-10">
            {/* Paper header */}
            <div className="mb-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="inline-flex shrink-0 rounded-xl bg-primary/10 p-2.5 text-primary sm:p-3">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="text-lg font-bold leading-tight text-foreground sm:text-xl md:text-2xl">
                      NutriAI: A Partitioned Edge-Cloud AI Architecture
                    </h3>
                    <a
                      href="https://doi.org/10.36227/techrxiv.176827180.05580888/v1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-all hover:border-primary hover:bg-primary/20"
                    >
                      View Paper
                      <ExternalLink size={11} />
                    </a>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    TechRxiv &middot; Preprint, January 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                Proposed a privacy-preserving mHealth architecture using a
                &ldquo;split-compute&rdquo; design where an on-device model
                ensures zero data leakage while Google Gemini API handles
                semantic reasoning in the cloud.
              </p>
              <p>
                Validated performance via a pilot study (n=20), achieving an
                ~88.8 MB memory footprint and low latency on edge devices,
                demonstrating a practical pathway for deploying AI health
                applications that respect user privacy.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {stats.map((stat, i) => {
                const StatIcon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + 0.1 * i }}
                    className="flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-border bg-secondary/30 px-4 py-3"
                  >
                    <div className="inline-flex shrink-0 rounded-lg bg-primary/10 p-2 text-primary">
                      <StatIcon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">
                        {stat.label}
                      </p>
                      <p className="truncate text-base font-bold text-foreground sm:text-lg">
                        {stat.hasCounter ? (
                          <AnimatedCounter
                            target={stat.value!}
                            suffix={stat.suffix!}
                          />
                        ) : (
                          stat.text
                        )}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {/* DOI link */}
            <div className="mt-6 border-t border-border pt-4">
              <a
                href="https://doi.org/10.36227/techrxiv.176827180.05580888/v1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
              >
                doi.org/10.36227/techrxiv.176827180.05580888/v1
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
