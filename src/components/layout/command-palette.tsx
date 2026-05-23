"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { githubProfile } from "@/data/github";
import { navLinks, profile, easterEggMessages } from "@/data/profile";
import { formatMailto } from "@/lib/utils";

const commands = [
  ...navLinks.map((l) => ({ id: l.href, label: `Go to ${l.label}`, href: l.href })),
  { id: "email", label: "Send email", href: formatMailto(profile.email) },
  { id: "linkedin", label: "Open LinkedIn", href: profile.linkedin },
  { id: "github", label: "Open GitHub", href: githubProfile.url },
  { id: "springer", label: "Springer publication", href: "https://link.springer.com/chapter/10.1007/978-981-96-9682-6_14" },
  { id: "easter", label: "🥚 Easter egg", href: "#about" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((o) => !o), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        toggle();
      }
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        const target = e.target as HTMLElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return;
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const run = (href: string, id: string) => {
    setOpen(false);
    if (id === "easter") {
      alert(easterEggMessages[Math.floor(Math.random() * easterEggMessages.length)]);
      return;
    }
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else if (href.startsWith("mailto:")) {
      window.location.href = href;
    } else {
      window.open(href, "_blank");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border border-black/10 bg-white/90 px-4 py-2 text-xs text-[var(--color-ink-muted)] shadow-lg backdrop-blur-md transition hover:bg-white md:flex"
        aria-label="Open command palette"
      >
        <Search className="h-3.5 w-3.5" />
        <kbd className="rounded border border-black/10 bg-black/5 px-1.5 py-0.5 font-mono text-[10px]">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[250] flex items-start justify-center bg-black/40 p-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl"
            >
              <Command label="Command menu" className="p-2">
                <div className="flex items-center gap-2 border-b border-black/5 px-3 py-2">
                  <Search className="h-4 w-4 text-[var(--color-ink-muted)]" />
                  <Command.Input
                    placeholder="Jump to section or action..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--color-ink-muted)]"
                  />
                </div>
                <Command.List className="max-h-72 overflow-y-auto p-2">
                  <Command.Empty className="py-6 text-center text-sm text-[var(--color-ink-muted)]">
                    No results.
                  </Command.Empty>
                  <Command.Group heading="Navigation">
                    {commands.map((cmd) => (
                      <Command.Item
                        key={cmd.id}
                        value={cmd.label}
                        onSelect={() => run(cmd.href, cmd.id)}
                        className="cursor-pointer rounded-lg px-3 py-2 text-sm aria-selected:bg-[#097fe8]/10 aria-selected:text-[#097fe8]"
                      >
                        {cmd.label}
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
