export interface WorkExperience {
  org: string
  role: string
  period: string
  points: string[]
}

export const previousWork: WorkExperience[] = [
  {
    org: "GTS Infosoft LLP",
    role: "Summer Intern",
    period: "May '25 – Jul '25",
    points: [
      "Trained and evaluated a computer-vision model (YOLO) to detect a dartboard's calibration points and dart tips from phone-camera images, comparing versions using accuracy metrics (mAP) on a held-out test set; found that adding more varied training data fixed unseen-style failures better than changing the model.",
      "Helped build a data-labeling pipeline where an existing model auto-labels images and confidence-based checks remove wrong labels, cleaning thousands of images and cutting out hundreds of false labels.",
      "Performed exploratory data analysis on real IoT telemetry (GPS, speed, steps, battery, temperature) and built a reusable GPS data-cleaning pipeline in Python/pandas flagging (0,0) coordinates, impossible position jumps, and low-quality fixes.",
      "Trained a movement-activity classifier (resting / walking / active) from speed and step data using scikit-learn, and prototyped anomaly detection on movement patterns for smarter device alerts.",
    ],
  },
  {
    org: "Emergence AI",
    role: "Research Intern",
    period: "May '26 – Jul '26",
    points: [
      "Designed the architecture of a Copilot-inspired Embedded Domain Specific Language (EDSL) in Lean for specifying and verifying embedded controller behavior.",
      "Developed stream-based models and formal specifications for reactive embedded systems using Lean, with an initial focus on water tank controller verification.",
      "Designed an AST-centric compilation pipeline separating DSL syntax, formal semantics, verification, and backend code generation for embedded applications.",
      "Researched formal verification workflows for embedded systems by modeling controller behavior in Lean and integrating theorem proving into the software development pipeline.",
      "Explored Lean metaprogramming techniques, including custom syntax extensions and macros, for building domain-specific languages.",
    ],
  },
]
