export const profile = {
  name: "Sanika Durgaprasad Uttarkar",
  shortName: "Sanika Uttarkar",
  title: "Software Engineer",
  tagline: "I build products that ship — from AI workflows to full-stack systems.",
  headline: "Engineering the future, one commit at a time.",
  subheadline:
    "Full-stack developer · AI-enabled platforms · Client-facing delivery · BE CSE @ KLE Tech",
  email: "sanikautkr23@gmail.com",
  phone: "+91 8866147195",
  location: "Karnataka, India",
  linkedin: "https://linkedin.com/in/sanika-uttarkar/",
  github: "https://github.com/sanikautkr03",
  availability: "Open to full-time roles · June 2026 grad",
  summary:
    "I'm a builder who understands both code and clients. At Medicodio AI I'm shipping GlobalCodio — an AI-powered immigration workflow platform — across the full stack while coordinating requirements, Agile delivery, and performance. I combine strong CS fundamentals (9.19 CGPA) with modern React/Next.js craft and a bias toward shipping.",
} as const;

export const education = [
  {
    degree: "B.E. Computer Science",
    school: "KLE Technological University",
    period: "2022 — June 2026",
    detail: "CGPA 9.19",
    tint: "sky" as const,
  },
  {
    degree: "Pre-University",
    school: "GSS PU College",
    period: "2021",
    detail: "90.33%",
    tint: "mint" as const,
  },
  {
    degree: "SSC",
    school: "St. Mary's High School",
    period: "2019",
    detail: "90.88%",
    tint: "lavender" as const,
  },
] as const;

export const experience = [
  {
    role: "Software Engineering Intern",
    company: "Medicodio AI",
    project: "GlobalCodio — AI Immigration Platform",
    location: "Bengaluru, Karnataka",
    period: "Jan 2026 — Present",
    highlights: [
      "Building and enhancing AI-powered immigration & visa workflow automation.",
      "Full-stack development, testing, and performance optimization on production features.",
      "Direct client collaboration for requirements, demos, and technical support.",
      "Agile coordination — planning, documentation, and onboarding in fast-paced delivery.",
    ],
    stack: ["Next.js", "React", "NestJS", "PostgreSQL", "MongoDB", "Jira"],
    tint: "peach" as const,
  },
] as const;

export const skills = {
  languages: ["C", "C++", "Python", "TypeScript"],
  frontend: ["React", "React Native", "Next.js"],
  backend: ["NestJS", "Node.js", "REST APIs"],
  databases: ["MongoDB", "PostgreSQL", "Oracle SQL"],
  tools: ["Jira", "Azure DevOps", "Cursor", "Git"],
  ai: ["AI Workflow Automation", "Deep Learning", "Ensemble ML", "Claude Code"],
} as const;

export const softSkills = [
  "Leadership",
  "Problem Solving",
  "Client Communication",
  "Agile Delivery",
  "Time Management",
  "Team Collaboration",
  "Attention to Detail",
  "Continuous Learning",
] as const;

export const achievements = [
  { label: "CGPA", value: "9.19", sub: "KLE Tech CSE" },
  { label: "Publications", value: "1+", sub: "Springer + in progress" },
  { label: "Projects", value: "4+", sub: "Shipped & research" },
  { label: "Internship", value: "2026", sub: "Medicodio AI" },
] as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#github", label: "GitHub" },
  { href: "#contact", label: "Contact" },
] as const;

/** LinkedIn-aligned highlights (profile is private; from CV + public sources) */
export const linkedInHighlights = [
  "Software Engineering Intern @ Medicodio AI — GlobalCodio",
  "B.E. Computer Science, KLE Technological University (CGPA 9.19)",
  "Published Springer author — fingerprint ML blood group classification",
  "Full-stack: React, Next.js, NestJS, PostgreSQL, MongoDB",
  "Research: V2X communication, blockchain incentives, deep learning",
] as const;

export const easterEggMessages = [
  "You found the builder mode. Sanika ships.",
  "Tip: Press ⌘K to jump anywhere.",
  "GlobalCodio is hiring builders — say hi.",
] as const;
