import { NavLink } from "react-router-dom"

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Activities", to: "/activities" },
  { label: "Projects", to: "/projects" },
  { label: "Previous Work", to: "/previous-work" },
  { label: "The Midnight Archive", to: "/midnight-archive" },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-metal-950/70 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <NavLink to="/" className="font-semibold tracking-tight text-metal-100">
          Prince Soni Adaniya
        </NavLink>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-metal-300">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `transition-colors hover:text-ember-400 ${
                    isActive ? "text-ember-400" : ""
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-metal-800/60 px-3 py-1.5 text-metal-100 transition-colors hover:border-ember-500/50"
            >
              Resume ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
