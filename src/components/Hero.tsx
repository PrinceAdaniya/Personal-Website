import { motion } from "framer-motion"
import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 pb-12 pt-16 text-center sm:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-semibold tracking-tight text-metal-100 sm:text-5xl">
          Hi, I'm <span className="text-ember-gradient">Prince</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-metal-300">
          B.Tech student in Mathematics and Computing at the Indian Institute of Science,
          Bangalore — exploring mathematics, algorithms, AI/ML, and computer systems
          through hands-on projects.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex flex-wrap justify-center gap-3"
      >
        <Link
          to="/projects"
          className="rounded-full bg-gradient-to-r from-ember-500 to-ember-700 px-5 py-2.5 text-sm font-medium text-metal-950 shadow-metal transition-transform hover:scale-105"
        >
          View Projects
        </Link>
        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/10 bg-metal-800/60 px-5 py-2.5 text-sm font-medium text-metal-100 transition-colors hover:border-ember-500/50"
        >
          View Resume ↗
        </a>
      </motion.div>
    </section>
  )
}
