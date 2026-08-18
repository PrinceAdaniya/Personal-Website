export interface Course {
  code: string
  name: string
  room?: string
  days: string
  timing: string
}

export const courses: Course[] = [
  {
    code: "E0 225",
    name: "Design and Analysis of Algorithms",
    days: "Mon, Wed",
    timing: "10:00 AM – 11:30 AM",
  },
  {
    code: "ADRL · E9 333",
    name: "Advanced Deep Representation Learning",
    days: "Mon, Wed",
    timing: "11:30 AM – 1:00 PM",
  },
  {
    code: "LAA · E0 298",
    name: "Linear Algebra and Applications",
    room: "B308, EE Dept.",
    days: "Tue, Thu",
    timing: "10:00 AM – 11:30 AM",
  },
  {
    code: "E2 202",
    name: "Random Processes",
    room: "MP20",
    days: "Tue, Thu",
    timing: "2:00 PM – 3:30 PM",
  },
  {
    code: "ADSAI · UMC 301",
    name: "Applied Data Science and AI",
    days: "Tue, Thu",
    timing: "3:45 PM – 5:15 PM",
  },
]

export const semesterLabel = "August 2026 Semester, IISc Bangalore"
export const seekingInternship = true
