"use client";

import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import HeroSection from "@/src/app/homepage/components/HeroSection";
import MarqueeSection from "@/src/app/homepage/components/MarqueeSection";
import AboutSection from "@/src/app/homepage/components/AboutSection";
import ProjectsSection from "@/src/app/homepage/components/ProjectsSection";
import BentoSection from "@/src/app/homepage/components/BentoSection";
import SkillsSection from "@/src/app/homepage/components/SkillsSection";
import ExperienceSection from "@/src/app/homepage/components/ExperienceSection";
import ContactSection from "@/src/app/homepage/components/ContactSection";

export default function Main() {
  return (
    <main style={{ background: "#000000", minHeight: "100vh" }}>
      <Header />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ProjectsSection />
      <BentoSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
