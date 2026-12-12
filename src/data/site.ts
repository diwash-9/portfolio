export const site = {
  name: "Devraj Khatiwada",
  firstName: "Devraj",
  lastName: "Khatiwada",
  initials: "DK",
  role: "Computer Science student, builder, and educator",
  handle: "diwash-9",
  domain: "devrajkhatiwada.com.np",
  url: "https://www.devrajkhatiwada.com.np",
  location: "Kathmandu, Nepal",
  timeZone: "Asia/Kathmandu",
  email: "devrajkhatiwada003@gmail.com",
  github: "https://github.com/diwash-9",
  githubRepos: "https://github.com/diwash-9?tab=repositories",
  linkedin: "https://www.linkedin.com/in/devrajkhatiwada/",
  youtube: "https://www.youtube.com/@digitalnomadacademy2",
  medium: "https://medium.com/@devrajkhatiwada003",
  resume: "/Devraj-Resume.pdf",
  intro: "I study computer science, build software, and teach what I learn.",
  lede: "My work sits between the classroom and the editor: full-stack web applications, small Linux tools, and technical lessons for students across Nepal.",
  currently:
    "Building Bidhan, Matchday, and CheckAnything; learning how AI systems are designed, evaluated, and taught.",
  availability:
    "Interested in software engineering internships, research collaborations, and teaching work.",
} as const

export type Social = {
  label: string
  handle: string
  href: string
}

export const socials: Social[] = [
  {
    label: "GitHub",
    handle: "github.com/diwash-9",
    href: site.github,
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/devrajkhatiwada",
    href: site.linkedin,
  },
  {
    label: "Medium",
    handle: "medium.com/@devrajkhatiwada003",
    href: site.medium,
  },
  {
    label: "YouTube",
    handle: "Digital Nomad Academy",
    href: site.youtube,
  },
]

export type WritingEntry = {
  title: string
  subtitle: string
  date: string
  excerpt: string
  href: string
  publication: string
}

export const writing: WritingEntry[] = [
  {
    title:
      "I Turned the Constitution of Nepal Into Something You Actually Want to Open",
    subtitle:
      "Bidhan takes all 308 articles and rebuilds them as lessons, quizzes, and a path you can finish.",
    date: "2026-10-15",
    excerpt:
      "I built Bidhan to make the Constitution of Nepal readable: all 308 articles turned into lessons, quizzes, and a branching path you can actually finish.",
    href: "https://medium.com/@devrajkhatiwada003/i-turned-the-constitution-of-nepal-into-something-you-actually-want-to-open-3b68a0186a03",
    publication: "Medium",
  },
  {
    title: "Do Random Numbers Really Follow a Pattern?",
    subtitle: "Testing Benford's Law Using Nepal's Census Data",
    date: "2026-01-19",
    excerpt:
      "A Netflix documentary got me thinking about Benford's Law, so I tested it against 7,000+ ward-level population figures from Nepal's 2021 census. The census data matched the theory surprisingly well.",
    href: "https://medium.com/@devrajkhatiwada003/do-random-numbers-really-follow-a-pattern-0f21cfc72741",
    publication: "Medium",
  },
]

export type NavItem = {
  label: string
  to: string
  blurb: string
}

export const navItems: NavItem[] = [
  {
    label: "Work",
    to: "/projects",
    blurb: "Web applications and tools built end to end.",
  },
  {
    label: "Writing",
    to: "/writing",
    blurb: "Notes on software, data, and teaching.",
  },
  {
    label: "Teaching",
    to: "/teaching",
    blurb: "Video lectures and study material for CS students.",
  },
  {
    label: "About",
    to: "/about",
    blurb: "Study, experience, and the longer story.",
  },
]

export const facts = [
  { label: "Based in", value: "Kathmandu, Nepal" },
  { label: "Studying", value: "B.Sc. CSIT, Tribhuvan University" },
  { label: "Focus", value: "Software, AI/ML, education" },
  { label: "Currently", value: "Building Bidhan, Matchday, and CheckAnything" },
]

export const education = [
  {
    degree: "B.Sc. Computer Science and Information Technology",
    institution: "Samriddhi College, Tribhuvan University",
    period: "2023 — 2027 (expected)",
    status: "In progress",
    location: "Kathmandu, Nepal",
    note: "Coursework across programming, systems, networking, databases, and software engineering, with an emphasis on turning theory into working software.",
    coursework: [
      "Core computer science",
      "Data structures & algorithms",
      "Networking",
      "Compilers",
      "Microprocessors",
      "DBMS",
      "Software engineering",
      "Operating systems",
    ],
  },
]

export type ExperienceEntry = {
  role: string
  org: string
  period: string
  location: string
  points: string[]
}

export const experience: ExperienceEntry[] = [
  {
    role: "Founder & Technical Educator",
    org: "Digital Nomad Academy",
    period: "Aug 2024 — Present",
    location: "Kathmandu, Nepal",
    points: [
      "Produce 50+ video lectures across computer networks, numerical methods, operating systems, and other core CS subjects.",
      "Reach 500+ active student viewers each month through a consistent weekly publishing schedule.",
      "Turn CSIT, BCA, BIM, and engineering syllabi into structured, example-led lessons.",
    ],
  },
  {
    role: "Sponsorship Coordinator & Community Service Officer",
    org: "Samriddhi IT Club",
    period: "Jul 2023 — Nov 2025",
    location: "Kathmandu, Nepal",
    points: [
      "Led fundraising for the college hackathon, securing financial and in-kind partnerships from local technology vendors.",
      "Ran IT outreach initiatives, providing technical troubleshooting and digital literacy support across campus.",
    ],
  },
  {
    role: "Deputy Campus Director",
    org: "Hult Prize at Samriddhi College",
    period: "May 2023 — Feb 2024",
    location: "Kathmandu, Nepal",
    points: [
      "Co-led the on-campus Hult Prize programme and kept its execution aligned with the global competition format.",
      "Helped assemble a panel of industry judges and mentors for social-enterprise pitches.",
    ],
  },
]

export type ExpertiseGroup = {
  label: string
  items: string[]
}

export const expertise: ExpertiseGroup[] = [
  {
    label: "Languages",
    items: ["Java", "Python", "C++", "C#", "JavaScript", "PHP"],
  },
  {
    label: "Backend & frameworks",
    items: [
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "Maven",
      ".NET",
      "Java Swing",
    ],
  },
  {
    label: "Web",
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Data & infrastructure",
    items: [
      "PostgreSQL",
      "Prisma",
      "Turso",
      "REST APIs",
      "Docker (basic)",
      "Git & GitHub",
    ],
  },
  {
    label: "Foundations",
    items: [
      "Data structures & algorithms",
      "Object-oriented programming",
      "Operating systems",
      "System design",
      "DBMS",
      "Software engineering",
    ],
  },
  {
    label: "AI & data exploration",
    items: ["Python", "Jupyter", "AI lab coursework", "Genetic algorithms"],
  },
]

export type ResearchInterest = {
  title: string
  note: string
}

export const researchInterests: ResearchInterest[] = [
  {
    title: "Artificial intelligence & machine learning",
    note: "Learning the mathematics and systems behind models, and building small experiments instead of treating them as black boxes.",
  },
  {
    title: "Information retrieval",
    note: "How search systems decide what is relevant, and how those ideas can make study tools more useful.",
  },
  {
    title: "Software engineering",
    note: "Maintainable backends, clear interfaces, and tools that fit the way people actually work.",
  },
  {
    title: "Computer science education",
    note: "What makes a technical idea click for students, especially in classrooms with limited resources.",
  },
]

export const contacts = [
  {
    label: site.email,
    note: "Email, usually the fastest way to reach me",
    href: `mailto:${site.email}`,
  },
  ...socials.map((social) => ({
    label: social.label,
    note: social.handle,
    href: social.href,
  })),
]
