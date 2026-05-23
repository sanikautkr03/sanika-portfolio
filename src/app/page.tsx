import { SiteFooter } from "@/components/layout/site-footer";
import { AboutSection } from "@/components/sections/about-section";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { GitHubSection } from "@/components/sections/github-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ResearchSection } from "@/components/sections/research-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TechLabSection } from "@/components/sections/tech-lab-section";
import { SectionDivider } from "@/components/effects/section-divider";
import { EasterEgg } from "@/components/effects/easter-egg";

export default function Home() {
  return (
    <>
      <EasterEgg />
      <HeroSection />
      <LogoMarquee />
      <CapabilitiesSection />
      <SectionDivider />
      <StatsSection />
      <AboutSection />
      <ProjectsSection />
      <ResearchSection />
      <ExperienceSection />
      <SkillsSection />
      <GitHubSection />
      <TechLabSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
