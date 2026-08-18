import { motion } from "framer-motion"
import profile from "../assets/profile.jpeg"

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="metal-panel grid gap-10 rounded-2xl p-8 sm:grid-cols-[minmax(0,320px)_1fr] sm:items-center"
      >
        <div className="overflow-hidden rounded-xl bg-metal-900/60 p-3 sm:p-4">
          <img
            src={profile}
            alt="Portrait of Prince Soni Adaniya"
            className="w-full rounded-lg object-cover object-center"
            style={{ aspectRatio: "740 / 1152" }}
          />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-metal-100">About</h2>
          <p className="mt-4 leading-relaxed text-metal-300">
            Hello, and welcome to my website! I'm Prince, a B.Tech student in
            Mathematics and Computing at the Indian Institute of Science, Bangalore. My
            academic interests lie in mathematics, algorithms, artificial intelligence,
            machine learning, and computer systems, and I enjoy exploring these areas
            through projects and hands-on work.
          </p>
          <p className="mt-4 leading-relaxed text-metal-300">
            I'm particularly interested in understanding how ideas from mathematics and
            computing can be used to build practical and interesting systems, from
            software to robotics.
          </p>
          <p className="mt-4 leading-relaxed text-metal-300">
            Outside academics, I enjoy playing volleyball, working with hardware, and
            learning about new technologies. Thank you for taking the time to visit my
            website!
          </p>
        </div>
      </motion.div>
    </section>
  )
}
