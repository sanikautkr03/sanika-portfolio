import {
  Brain,
  Code2,
  GitBranch,
  Layers,
  MessageSquare,
  Rocket,
  Smartphone,
  Users,
} from "lucide-react";

export const capabilities = [
  {
    id: "swe",
    title: "Software Development",
    description: "Full-stack systems, APIs, and production-grade architecture.",
    icon: Code2,
    accent: "var(--color-brand-blue)",
  },
  {
    id: "ai",
    title: "AI Engineering",
    description: "Workflow automation, intelligent agents, and ML-driven features.",
    icon: Brain,
    accent: "var(--color-brand-purple)",
  },
  {
    id: "app",
    title: "App Development",
    description: "React Native & web apps shipped to real users.",
    icon: Smartphone,
    accent: "var(--color-brand-teal)",
  },
  {
    id: "client",
    title: "Client Delivery",
    description: "Requirements, demos, and stakeholder communication.",
    icon: MessageSquare,
    accent: "var(--color-brand-amber)",
  },
  {
    id: "product",
    title: "Product Thinking",
    description: "Scope, prioritization, and outcome-focused execution.",
    icon: Layers,
    accent: "var(--color-brand-gold)",
  },
  {
    id: "team",
    title: "Collaboration",
    description: "Agile teams, code review, and cross-functional shipping.",
    icon: Users,
    accent: "var(--color-brand-pink)",
  },
  {
    id: "systems",
    title: "System Design",
    description: "Data models, performance, and scalable patterns.",
    icon: GitBranch,
    accent: "var(--color-brand-blue-soft)",
  },
  {
    id: "research",
    title: "Research & Innovation",
    description: "V2X blockchain, ML publications, and experimentation.",
    icon: Rocket,
    accent: "var(--color-brand-green)",
  },
] as const;

export const journey = [
  { year: "2019", label: "SSC · 90.88%", detail: "Foundation in STEM" },
  { year: "2021", label: "Pre-University · 90.33%", detail: "GSS PU College" },
  { year: "2022", label: "B.E. CSE @ KLE Tech", detail: "Computer Science" },
  { year: "2024", label: "Flight Management System", detail: "DSA & graphs" },
  { year: "2025", label: "Vital Choice · Healthcare app", detail: "React Native" },
  { year: "2026", label: "Medicodio AI · GlobalCodio", detail: "Production AI SaaS" },
  { year: "2026", label: "Springer publication (ITAI)", detail: "93% ML accuracy" },
] as const;
