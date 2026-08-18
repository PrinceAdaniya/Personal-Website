import { motion } from "framer-motion"
import { thoughts } from "../lib/thoughts"
import { renderMarkdownLite } from "../lib/markdown"
import { useLike } from "../lib/useLike"
import ChaosBackground from "./ChaosBackground"

function ThoughtEntry({ thought, index }: { thought: (typeof thoughts)[number]; index: number }) {
  const { liked, toggle } = useLike(thought.slug)

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="metal-panel rounded-2xl border-l-2 border-l-ember-600/60 p-8 sm:p-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl italic text-metal-100">{thought.title}</h2>
        {thought.date && <time className="text-xs text-metal-500">{thought.date}</time>}
      </div>
      <div
        className="prose-thought mt-4 text-base leading-relaxed text-metal-300"
        dangerouslySetInnerHTML={{ __html: renderMarkdownLite(thought.body) }}
      />
      <button
        type="button"
        onClick={toggle}
        className={`mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
          liked
            ? "border-ember-500/60 text-ember-400"
            : "border-white/10 text-metal-400 hover:border-ember-500/40 hover:text-ember-400"
        }`}
      >
        <span>{liked ? "♥" : "♡"}</span>
        {liked ? "Liked" : "Like"}
      </button>
    </motion.article>
  )
}

export default function MidnightArchive() {
  return (
    <section className="relative isolate overflow-hidden">
      <ChaosBackground />
      <div className="relative mx-auto max-w-4xl px-6 py-16">
        <h1 className="font-serif text-3xl italic tracking-tight text-metal-100">
          The Midnight Archive
        </h1>
        <p className="mt-1 text-sm text-metal-400">
          Raw, unedited thoughts — the kind that show up in the shower or at 2 a.m. This
          is what my brain actually looks like: signals firing everywhere, nothing quite
          settled.
        </p>

        <div className="mt-10 flex flex-col gap-8">
          {thoughts.map((thought, i) => (
            <ThoughtEntry key={thought.slug} thought={thought} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
