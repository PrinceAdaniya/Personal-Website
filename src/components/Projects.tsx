import { motion } from "framer-motion"
import { projects } from "../data/projects"
import ProjectCard from "./ProjectCard"

export default function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-semibold text-metal-100"
      >
        Projects
      </motion.h1>
      <p className="mt-1 text-sm text-metal-400">
        All public repos from{" "}
        <a
          href="https://github.com/PrinceAdaniya"
          target="_blank"
          rel="noreferrer"
          className="text-ember-400 hover:underline"
        >
          github.com/PrinceAdaniya
        </a>
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
