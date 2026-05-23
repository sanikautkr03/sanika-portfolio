"use client";

import { motion } from "framer-motion";
import { Bot, Code2, FlaskConical, Users } from "lucide-react";
import { fadeUp } from "@/lib/motion";

const pillars = [
  {
    icon: Code2,
    title: "Full-stack craft",
    desc: "Next.js, NestJS, PostgreSQL — production architectures.",
    accent: "#097fe8",
  },
  {
    icon: Bot,
    title: "AI engineering",
    desc: "Agents, workflows, and ML systems that solve real problems.",
    accent: "#ad6ded",
  },
  {
    icon: Users,
    title: "Client delivery",
    desc: "Demos, Agile sprints, and stakeholder alignment at Medicodio.",
    accent: "#2a9d99",
  },
  {
    icon: FlaskConical,
    title: "Research",
    desc: "Published Springer work + ongoing V2X intelligent systems.",
    accent: "#62aef0",
  },
];

export function AboutPillars() {
  return (
    <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((p, i) => {
        const Icon = p.icon;
        return (
          <motion.article
            key={p.title}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            whileHover={{ y: -4 }}
            className="glass-card group relative overflow-hidden rounded-2xl p-5 transition-shadow hover:shadow-[var(--shadow-notion-hover)]"
          >
            <div
              className="absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-30 blur-2xl transition-opacity group-hover:opacity-50"
              style={{ background: p.accent }}
            />
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: `${p.accent}18`, color: p.accent }}
            >
              <Icon className="h-5 w-5" />
            </div>
            <h4 className="mt-4 font-semibold">{p.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">{p.desc}</p>
          </motion.article>
        );
      })}
    </div>
  );
}
