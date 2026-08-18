export interface Project {
  name: string
  description: string
  tags: string[]
  url?: string
}

export const projects: Project[] = [
  {
    name: "AlgoLens",
    description:
      "A full-stack learning analytics platform for DSA practice, with clean separation across schema, API, and business-logic layers. Features an explainable weakness-scoring engine combining failure rate, solve time, hint dependency, and revision urgency into a transparent, interpretable formula rather than a black-box model, plus a recommendation layer that turns attempt history into prioritized next-practice suggestions.",
    tags: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "React"],
    url: "https://github.com/PrinceAdaniya/Algolens",
  },
  {
    name: "Baymax Prototype",
    description:
      "A soft-bodied, voice-activated healthcare companion robot inspired by Big Hero 6's Baymax. As design lead and microcontroller programmer: designed the full mechanical structure — a gear-and-rack scissor-lift torso for vertical folding motion — wrote the Arduino firmware for servo-based movement and gestures, built the serial bridge between a Raspberry Pi and Arduino Uno, and implemented OpenCV face detection plus a Gemini-powered conversational health assistant.",
    tags: ["Arduino", "Raspberry Pi", "Python", "OpenCV", "Gemini AI", "Robotics"],
    url: "https://github.com/HarbhajanKhanna797/Baymax-prototype",
  },
  {
    name: "Quest System",
    description:
      "A Solo Leveling-inspired life gamification app. Issues daily quests across fitness, diet, sleep, hygiene, and learning — complete them within 24 hours to earn points that convert to real spendable money, or miss them and watch the money lock away into savings. A single-file vanilla HTML/CSS/JS app, no backend.",
    tags: ["HTML", "CSS", "JavaScript", "Chart.js"],
    url: "https://github.com/PrinceAdaniya/Solo-Leveling",
  },
  {
    name: "LED Cube",
    description:
      "Led a multidisciplinary team building a 12×12×12 LED Cube (1,728 LEDs) shown at IISc Open Day. Developed the control software for animation and visualization patterns, and debugged the full software-hardware pipeline across Arduino, LED drivers, shift registers, and control logic, resolving synchronization and timing issues.",
    tags: ["Arduino", "Embedded Systems", "C++"],
  },
  {
    name: "Ensemble Methods",
    description:
      "Research into context-aware ensemble learning: designed a 'Noisy Random Forest' combining bootstrap sampling, label-noise injection, and Gini splits on random feature subsets, raising Sonar accuracy from 0.7258 to 0.8103 and Breast Cancer from 0.957 to 0.9614. Also fixed an instability in Breiman's strength–correlation tree-quality score (redesigning s²/c to s²/(c+1)) for stable evaluation, and tuned a controlled-randomness feature-selection scheme across 50 runs per configuration — the final method beat Noisy Random Forest while running roughly 7× faster.",
    tags: ["Python", "Scikit-learn", "Random Forests", "XGBoost"],
    url: "https://github.com/PrinceAdaniya/Ensemble-Methods",
  },
]
