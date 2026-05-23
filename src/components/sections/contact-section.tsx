"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { githubProfile } from "@/data/github";
import { CinematicMesh } from "@/components/effects/cinematic-mesh";
import { Button } from "@/components/ui/button";
import { MagneticLink } from "@/components/ui/magnetic-link";
import { SplitReveal } from "@/components/effects/split-reveal";
import { formatMailto } from "@/lib/utils";

export function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const subject = String(fd.get("subject") || "Portfolio inquiry");
    const body = String(fd.get("message") || "");
    window.location.href = formatMailto(
      profile.email,
      subject,
      `Hi Sanika,\n\n${body}\n\n— ${name}`
    );
  };

  return (
    <section
      id="contact"
      className="relative scroll-anchor overflow-hidden py-[var(--section-padding)]"
    >
      <CinematicMesh variant="dark" />
      <div className="absolute inset-0 bg-navy/50" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[var(--layout-max)] px-[clamp(1rem,5vw,2rem)]">
        {/* Recruiter CTA strip */}
        <motion.div
          className="mb-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <p className="font-mono text-xs text-brand-blue-soft uppercase tracking-widest">
              Recruiting?
            </p>
            <p className="mt-1 text-lg font-semibold text-white">
              Full-time SWE roles · June 2026 grad · Remote-friendly
            </p>
          </div>
          <MagneticLink href={formatMailto(profile.email)} external>
            <Button size="lg" className="glow-ring bg-white text-black hover:bg-white/95">
              Email directly
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </MagneticLink>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-medium tracking-widest text-brand-blue-soft uppercase">
              Contact
            </p>
            <h2 className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-white">
              <SplitReveal as="span" text="Let's build" className="block" delay={0.05} />
              <span className="text-gradient">
                <SplitReveal as="span" text="something elite." delay={0.15} />
              </span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-white/60">
              I respond within 24 hours. Happy to walk through architecture, demos, or research
              work on a call.
            </p>

            <motion.div
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-2.5"
              animate={{
                boxShadow: [
                  "0 0 0 color-mix(in srgb, var(--color-brand-emerald) 0%, transparent)",
                  "var(--glow-emerald)",
                  "0 0 0 color-mix(in srgb, var(--color-brand-emerald) 0%, transparent)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-sm font-medium text-emerald-200">Available for opportunities</span>
            </motion.div>

            <ul className="mt-10 space-y-4 text-white/70">
              <li className="flex items-center gap-3 transition hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-brand-blue-soft" />
                <a href={formatMailto(profile.email)} className="hover:underline">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-blue-soft" />
                {profile.phone}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-brand-blue-soft" />
                {profile.location}
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticLink href={profile.linkedin} external>
                <Button variant="secondary" size="md">
                  <Globe className="h-4 w-4" />
                  LinkedIn
                </Button>
              </MagneticLink>
              <MagneticLink href={githubProfile.url} external>
                <Button variant="secondary" size="md">
                  GitHub
                </Button>
              </MagneticLink>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              onSubmit={handleSubmit}
              className="holographic-border glass-panel glow-ring rounded-3xl border border-white/10 p-8 md:p-10"
            >
              <h3 className="text-lg font-semibold text-white">Send a message</h3>
              <p className="mt-1 text-sm text-white/50">Opens your email client with a draft.</p>

              <div className="mt-8 space-y-5">
                {(["name", "subject"] as const).map((field) => (
                  <div key={field}>
                    <label htmlFor={field} className="text-xs font-medium text-white/60 capitalize">
                      {field}
                    </label>
                    <input
                      id={field}
                      name={field}
                      required
                      className="mt-2 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-brand-blue-soft/50 focus:ring-2 focus:ring-brand-blue/30"
                      placeholder={field === "name" ? "Your name" : "Role / collaboration"}
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="text-xs font-medium text-white/60">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-brand-blue-soft/50 focus:ring-2 focus:ring-brand-blue/30"
                    placeholder="Tell me about the role or project..."
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="mt-8 w-full bg-white text-black hover:bg-white/90"
              >
                <Send className="h-4 w-4" />
                Send message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
