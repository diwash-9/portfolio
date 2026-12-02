export const academy = {
  name: "Digital Nomad Academy",
  founded: "2024",
  role: "Founder & Technical Educator",
  description:
    "Digital Nomad Academy is an educational channel I started in 2024. It publishes structured video lectures for students working through CSIT, BCA, BIM, and engineering syllabi, with a focus on numerical methods, computer networks, operating systems, and data analysis.",
  reach:
    "50+ lectures published, with 500+ active student viewers each month. I also contribute study material with HamroCSIT.",
  href: "https://www.youtube.com/@digitalnomadacademy2",
}

export const teachingStats = [
  { value: "50+", label: "video lectures published" },
  { value: "500+", label: "active student viewers each month" },
  { value: "2024", label: "teaching since" },
]

export type Playlist = {
  id: string
  title: string
  videos: number
  channel: string
  about: string
  for: string
  href: string
}

export const playlists: Playlist[] = [
  {
    id: "numerical-method",
    title: "Numerical Method in Nepali",
    videos: 26,
    channel: "Digital Nomad Academy",
    about:
      "Numerical methods chapter by chapter, from non-linear equations to differentiation and integration, with worked examples.",
    for: "Bachelor-level students taking Numerical Methods. Taught in Nepali.",
    href: "https://www.youtube.com/playlist?list=PL_t29gGD01swfExTzXakkyyuExvVdsh9b",
  },
  {
    id: "eda-python",
    title: "Complete EDA with Python: 25 Years of Premier League Data",
    videos: 10,
    channel: "Digital Nomad Academy",
    about:
      "Exploratory data analysis in Python on 25 years of football match data, from cleaning to insights.",
    for: "Python learners meeting data analysis for the first time.",
    href: "https://www.youtube.com/playlist?list=PLLSUNk1as9EE",
  },
  {
    id: "csit-breakdown",
    title: "BSc.CSIT Semester-wise Breakdown",
    videos: 3,
    channel: "Digital Nomad Academy",
    about:
      "Walkthroughs of the first three semester CSIT syllabi with study resources.",
    for: "Current and incoming BSc.CSIT students.",
    href: "https://www.youtube.com/playlist?list=PL_t29gGD01symSIyiEgRc5KgUDnsg9Sp6",
  },
]

export const teachingPrinciples = [
  {
    title: "Start from the syllabus",
    note: "Map the lesson to what students are actually examined on, then earn the detour.",
  },
  {
    title: "Work the examples",
    note: "Show the method on a concrete problem instead of explaining it in the abstract.",
  },
  {
    title: "Keep the language direct",
    note: "Teach in Nepali where it lowers the barrier, and keep the technical vocabulary intact.",
  },
]
