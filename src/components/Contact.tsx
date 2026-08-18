import { motion } from "framer-motion"

const CONTACTS = [
  {
    label: "Personal Email",
    value: "princeadaniya@gmail.com",
    href: "mailto:princeadaniya@gmail.com",
  },
  {
    label: "IISc Email",
    value: "princesoni@iisc.ac.in",
    href: "mailto:princesoni@iisc.ac.in",
  },
  { label: "Phone", value: "+91 7878622921", href: "tel:+917878622921" },
  {
    label: "GitHub",
    value: "github.com/PrinceAdaniya",
    href: "https://github.com/PrinceAdaniya",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/princeadaniya",
    href: "https://www.linkedin.com/in/princeadaniya/",
  },
]

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-16 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl font-semibold text-metal-100">Contact</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CONTACTS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noreferrer" : undefined}
              className="metal-panel rounded-xl px-4 py-3 transition-colors hover:border-ember-500/40"
            >
              <div className="text-xs uppercase tracking-wide text-metal-400">
                {c.label}
              </div>
              <div className="mt-1 text-sm text-metal-100">{c.value}</div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
