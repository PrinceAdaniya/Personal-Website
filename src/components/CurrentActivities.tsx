import { motion } from "framer-motion"
import { courses, semesterLabel, seekingInternship } from "../data/courses"

export default function CurrentActivities() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-semibold text-metal-100">Current Activities</h1>
        <p className="mt-1 text-sm text-metal-400">{semesterLabel}</p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-metal-800/70 text-metal-300">
                <th className="px-4 py-3 font-medium">Course</th>
                <th className="px-4 py-3 font-medium">Days</th>
                <th className="px-4 py-3 font-medium">Timing</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.code} className="border-t border-white/5 bg-metal-900/60">
                  <td className="px-4 py-3">
                    <div className="font-medium text-metal-100">{c.name}</div>
                    <div className="text-xs text-metal-400">
                      {c.code}
                      {c.room ? ` · ${c.room}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-metal-300">{c.days}</td>
                  <td className="px-4 py-3 text-metal-300">{c.timing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {seekingInternship && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-ember-600/40 bg-ember-600/10 px-4 py-2 text-sm text-ember-400">
            <span className="h-2 w-2 rounded-full bg-ember-500" />
            Currently open to internship opportunities
          </div>
        )}
      </motion.div>
    </section>
  )
}
