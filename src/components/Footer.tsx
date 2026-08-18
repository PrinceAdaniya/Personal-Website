import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { lawsOfPower } from "../data/lawsOfPower"

export default function Footer() {
  const location = useLocation()
  const [law, setLaw] = useState(
    () => lawsOfPower[Math.floor(Math.random() * lawsOfPower.length)]
  )

  useEffect(() => {
    setLaw(lawsOfPower[Math.floor(Math.random() * lawsOfPower.length)])
  }, [location.pathname])

  return (
    <footer className="border-t border-white/5 py-8 text-center text-sm text-metal-300">
      <p className="italic">
        Law {law.number}: {law.title}
      </p>
      <p className="mt-1 text-metal-400">— The 48 Laws of Power, Robert Greene</p>
    </footer>
  )
}
