import type { TintKey } from "@/lib/tints";
import { projectRepoMap } from "./github";

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  problem: string;
  solution: string;
  description: string;
  impact: string;
  stack: string[];
  architecture: string[];
  challenges: string[];
  github?: string;
  live?: string;
  tint: TintKey;
  featured: boolean;
  status: "production" | "research" | "academic" | "internship";
};

const baseProjects: Omit<Project, "github">[] = [
  {
    slug: "autonomous-car-v2x",
    title: "Autonomous Car & V2X Research",
    year: "2026",
    role: "Lead developer · Research",
    problem:
      "Vehicles need trustworthy, low-latency alerts when collision risk emerges in dense traffic.",
    solution:
      "SUMO-integrated simulator with secure V2X messaging, collision prediction (TTC), and blockchain-inspired collaboration incentives.",
    description:
      "Real-time traffic simulation with SUMO integration, collision-risk algorithms, and blockchain-based V2X alert broadcasting.",
    impact: "Open-source V2X simulator · PoC research in progress.",
    stack: ["Python", "SUMO", "ECDSA", "IEEE 1609.2", "V2X"],
    architecture: [
      "main.py simulation controller",
      "Certifying Authority + HSM security modules",
      "BSM / PSM / SPAT message pipeline (SAE J2735)",
      "SHA-256 + SECP256R1 + X.509 certificate chain",
    ],
    challenges: [
      "Implementing IEEE 1609.2 security end-to-end",
      "Real-time collision prediction at scale",
      "Designing incentive-based collaboration proofs",
    ],
    tint: "sky",
    featured: true,
    status: "research",
  },
  {
    slug: "vital-choice",
    title: "Vital Choice",
    year: "2025",
    role: "Mobile developer",
    problem:
      "Patients need continuous support to quit tobacco with habit tracking and motivational engagement.",
    solution:
      "React Native app with Firebase backend — habit tracking, wellness content, deployed with KLE Dental College.",
    description:
      "Mobile healthcare app for tobacco cessation — habit tracking, motivational content, deployed with KLE Dental College.",
    impact: "Used in clinical patient-support workflows.",
    stack: ["React Native", "Firebase", "Healthcare UX"],
    architecture: [
      "Cross-platform React Native UI",
      "Firebase auth & real-time data sync",
      "Habit-tracking modules with push reminders",
    ],
    challenges: [
      "Designing for low-friction daily check-ins",
      "Offline-friendly state for clinic environments",
    ],
    tint: "mint",
    featured: true,
    status: "academic",
  },
  {
    slug: "flight-management",
    title: "Flight Management System",
    year: "2024",
    role: "Systems programmer",
    problem:
      "Flight networks need fast routing, booking management, and cancellation handling across many nodes.",
    solution:
      "C-based system using graph ADTs and Dijkstra's algorithm for cost-optimal paths with dynamic flight management.",
    description:
      "High-performance scheduling, booking, and routing system using optimized data structures and Dijkstra's algorithm.",
    impact: "Sub-second routing on large flight graphs.",
    stack: ["C", "DSA", "Graph Algorithms"],
    architecture: [
      "Graph representation of flight connections",
      "Dijkstra shortest-path by cost",
      "User/manager auth with file-backed bookings",
    ],
    challenges: [
      "Optimizing graph traversal for large networks",
      "Persistent booking state per user",
    ],
    tint: "lavender",
    featured: false,
    status: "academic",
  },
];

export const projects: Project[] = baseProjects.map((p) => ({
  ...p,
  github: projectRepoMap[p.slug]?.github,
}));
