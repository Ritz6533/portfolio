"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react"

const links = [
  {
    label: "GitHub",
    href: "https://github.com/Ritz6533",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ritesh-jung-shah/",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:shahriteshjung@gmail.com",
    icon: Mail,
  },
]

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <footer
      id="contact"
      className="relative border-t border-border px-6 py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute bottom-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 inline-block font-mono text-sm text-primary">
            {"// Contact"}
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground text-balance md:text-4xl">
            {"Let's work together"}
          </h2>
          <p className="mx-auto mb-10 max-w-lg text-base leading-relaxed text-muted-foreground">
            {"I'm always open to discussing new opportunities, collaborations, or just having a chat about AI and software engineering."}
          </p>
        </motion.div>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-card/50 px-6 py-4 text-foreground transition-all duration-300 hover:border-primary/40 hover:bg-card hover:shadow-[0_0_24px_-6px] hover:shadow-primary/15 sm:w-auto"
            >
              <link.icon
                size={20}
                className="text-primary"
              />
              <span className="text-sm font-medium">{link.label}</span>
              <ArrowUpRight
                size={14}
                className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
              />
            </a>
          ))}
        </motion.div>

        {/* Footer bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-border pt-8"
        >
          <p className="text-xs text-muted-foreground">
            {"Designed & Built by Ritesh Jung Shah"}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
