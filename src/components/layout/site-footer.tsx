import { githubProfile } from "@/data/github";
import { profile, navLinks } from "@/data/profile";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-white py-12">
      <div className="mx-auto flex max-w-[var(--layout-max)] flex-col gap-8 px-[clamp(1rem,7.22vw,1.5rem)] md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            {profile.title} · {profile.availability}
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-4">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-[var(--color-ink-muted)] hover:text-black"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={githubProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--color-ink-muted)] hover:text-black"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[var(--color-ink-muted)] hover:text-black"
          >
            LinkedIn
          </a>
        </nav>
        <p className="text-xs text-[var(--color-ink-muted)]">
          © {new Date().getFullYear()} · Crafted with Next.js, Framer Motion & GSAP
        </p>
      </div>
    </footer>
  );
}
