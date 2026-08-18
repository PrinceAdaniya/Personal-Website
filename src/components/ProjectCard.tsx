import { motion } from "framer-motion"
import type { Project } from "../data/projects"

export default function ProjectCard({ project }: { project: Project }) {
  const content = (
    <>
      <h3 className="text-lg font-semibold text-metal-100">{project.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-metal-300">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-metal-800 px-2.5 py-1 text-xs text-metal-300"
          >
            {tag}
          </span>
        ))}
      </div>
      {project.url ? (
        <span className="mt-4 text-sm text-ember-400">View on GitHub →</span>
      ) : (
        <span className="mt-4 text-sm text-metal-500">Repo coming soon</span>
      )}
    </>
  )

  const className =
    "metal-panel flex flex-col rounded-2xl p-6 transition-colors hover:border-ember-500/40"

  if (project.url) {
    return (
      <motion.a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        whileHover={{ y: -4 }}
        className={className}
      >
        {content}
      </motion.a>
    )
  }

  return <div className={className}>{content}</div>
}
