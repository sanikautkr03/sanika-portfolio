"use client";

export function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`relative z-10 h-16 w-full overflow-hidden md:h-24 ${flip ? "rotate-180" : ""}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 h-full w-full"
      >
        <path
          fill="var(--color-surface-soft)"
          d="M0,40 C360,90 720,0 1440,50 L1440,80 L0,80 Z"
        />
      </svg>
    </div>
  );
}
