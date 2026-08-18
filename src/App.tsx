import { Routes, Route } from "react-router-dom"
import NeuralBackground from "./components/NeuralBackground"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"
import ActivitiesPage from "./pages/ActivitiesPage"
import ProjectsPage from "./pages/ProjectsPage"
import PreviousWorkPage from "./pages/PreviousWorkPage"
import MidnightArchivePage from "./pages/MidnightArchivePage"

export default function App() {
  return (
    <div className="min-h-screen">
      <NeuralBackground />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/previous-work" element={<PreviousWorkPage />} />
          <Route path="/midnight-archive" element={<MidnightArchivePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
