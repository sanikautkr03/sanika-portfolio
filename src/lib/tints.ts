/** Pastel card tints from design system — original portfolio mapping */

export const tintMap = {
  peach: "bg-[#ffe8d4] border-[#f5d0b8]/60",
  rose: "bg-[#fde0ec] border-[#f0c4d4]/60",
  mint: "bg-[#d9f3e1] border-[#b8e6c8]/60",
  lavender: "bg-[#e6e0f5] border-[#d4cce8]/60",
  sky: "bg-[#dcecfa] border-[#c4dff5]/60",
  yellow: "bg-[#fef7d6] border-[#f5e9a8]/60",
  cream: "bg-[#f8f5e8] border-[#ebe6d4]/60",
} as const;

export type TintKey = keyof typeof tintMap;

export function getTintClass(tint: TintKey) {
  return tintMap[tint];
}
