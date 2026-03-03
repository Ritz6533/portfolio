"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, GraduationCap, Award, Briefcase } from "lucide-react"

interface TimelineItem {
  title: string
  organization: string
  location?: string
  date: string
  bullets: string[]
  icon: React.ElementType
  type: "work" | "education" | "certification"
}

const timeline: TimelineItem[] = [
  {
    title: "Triad Challenge Event",
    organization: "Triad Group PLC",
    location: "Milton Keynes, UK",
    date: "Jan 2025",
    bullets: [
      "Co-developed an NHS Appointment Booking System prototype within a cross-functional Agile team, adhering to strict NHS design standards.",
      "Developed As-Is and To-Be process maps to improve patient appointment scheduling and referral workflows.",
      "Presented a functional MVP to senior stakeholders, emphasizing WCAG-compliant accessibility and scalable architecture.",
    ],
    icon: Building2,
    type: "work",
  },
  {
    title: "Data Science Job Simulation",
    organization: "British Airways (via Forage)",
    date: "Feb 2024",
    bullets: [
      "Developed Python-based web scraping pipelines using Pandas and BeautifulSoup to collect and analyze customer review data.",
      "Built a predictive ML model to forecast customer purchasing behaviour, translating insights into business-focused recommendations.",
    ],
    icon: Briefcase,
    type: "work",
  },
  {
    title: "IEUK 2023: Technology Internship",
    organization: "Bright Network / Lloyds Banking Group",
    date: "Jun - Jul 2023",
    bullets: [
      "Participated in a Hackathon hosted by Lloyds Banking Group, showcasing critical thinking, problem-solving, and analytical reasoning.",
      "Gained insights into software engineering, cloud computing, and digital marketing through hands-on sessions.",
    ],
    icon: Briefcase,
    type: "work",
  },
  {
    title: "BSc Computing (Software Engineering)",
    organization: "University of Northampton",
    date: "Oct 2021 - May 2025",
    bullets: [
      "Achieved First Class Honours.",
      "Recipient of merit-based UON International Scholarship.",
    ],
    icon: GraduationCap,
    type: "education",
  },
  {
    title: "Certifications",
    organization: "Microsoft & LinkedIn Learning",
    date: "Ongoing",
    bullets: [
      "Career Essentials in Software Development by Microsoft and LinkedIn.",
      "Programming Foundations: Fundamentals.",
      "Developing Your Emotional Intelligence.",
      "Critical Thinking for Better Judgment and Decision-Making.",
    ],
    icon: Award,
    type: "certification",
  },
]

const typeColors: Record<string, { dot: string; badge: string }> = {
  work: {
    dot: "bg-primary shadow-primary/40",
    badge: "border-primary/30 bg-primary/10 text-primary",
  },
  education: {
    dot: "bg-accent shadow-accent/40",
    badge: "border-accent/30 bg-accent/10 text-accent",
  },
  certification: {
    dot: "bg-chart-3 shadow-chart-3/40",
    badge: "border-chart-3/30 bg-chart-3/10 text-chart-3",
  },
}

const typeLabels: Record<string, string> = {
  work: "Experience",
  education: "Education",
  certification: "Certification",
}

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="relative px-6 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute top-1/2 right-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-accent/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-4xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-3 inline-block font-mono text-sm text-primary">
            {"// Experience & Education"}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
            My journey so far
          </h2>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
            From international scholarship recipient to published researcher
            &mdash; a timeline of growth in software engineering and AI.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - left-aligned on mobile, centered on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-[15px] h-full w-px bg-gradient-to-b from-primary/40 via-border to-transparent md:left-1/2 md:-translate-x-px"
          />

          <div className="space-y-8 md:space-y-12">
            {timeline.map((item, i) => {
              const Icon = item.icon
              const colors = typeColors[item.type]
              const isEven = i % 2 === 0

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute top-1 left-[15px] z-10 md:left-1/2 md:-translate-x-1/2">
                    <div
                      className={`h-3 w-3 rounded-full shadow-lg ${colors.dot}`}
                    />
                  </div>

                  {/* Content - offset from the line on mobile */}
                  <div
                    className={`ml-10 w-[calc(100%-2.5rem)] md:ml-0 md:w-1/2 ${
                      isEven ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="group rounded-xl border border-border bg-card/50 p-4 transition-all duration-300 hover:border-primary/30 hover:bg-card hover:shadow-[0_0_24px_-6px] hover:shadow-primary/15 sm:p-6">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${colors.badge}`}
                        >
                          <Icon size={12} />
                          {typeLabels[item.type]}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="mb-1 text-base font-semibold text-foreground sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mb-3 text-sm text-muted-foreground">
                        {item.organization}
                        {item.location && (
                          <span> &middot; {item.location}</span>
                        )}
                      </p>

                      <ul className="space-y-2">
                        {item.bullets.map((bullet, j) => (
                          <li
                            key={j}
                            className="flex gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/40" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
