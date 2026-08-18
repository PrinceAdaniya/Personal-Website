import { motion } from "framer-motion"
import { previousWork } from "../data/previousWork"

export default function PreviousWork() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-semibold text-metal-100">Previous Work</h1>
      <p className="mt-1 text-sm text-metal-400">Internships and research roles</p>

      <div className="mt-8 flex flex-col gap-6">
        {previousWork.map((job, i) => (
          <motion.div
            key={job.org}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="metal-panel rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold text-metal-100">{job.org}</h2>
              <span className="text-xs text-metal-400">{job.period}</span>
            </div>
            <div className="text-sm text-ember-400">{job.role}</div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-metal-300">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
