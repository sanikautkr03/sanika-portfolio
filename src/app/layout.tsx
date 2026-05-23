import type { Metadata } from "next";
import { Inter, Source_Serif_4, Geist_Mono } from "next/font/google";
import { CommandPalette } from "@/components/layout/command-palette";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { SiteNav } from "@/components/layout/site-nav";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { ScrollProgress } from "@/components/effects/scroll-progress";
import { GsapProvider } from "@/components/providers/gsap-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.shortName} · Software Engineer`,
  description: profile.tagline,
  keywords: [
    "Software Engineer",
    "Full Stack",
    "Next.js",
    "React",
    "Medicodio",
    "GlobalCodio",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — Portfolio`,
    description: profile.summary,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider>
          <GsapProvider>
            <LoadingScreen />
            <ScrollProgress />
            <CustomCursor />
            <SiteNav />
            <main>{children}</main>
            <CommandPalette />
          </GsapProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
