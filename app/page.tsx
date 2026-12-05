import Header from "@/components/landingPage/Header";
import HeroSection from "@/components/landingPage/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ActivitySection from "@/components/portfolio/ActivitySection";
import Contact from "@/components/landingPage/Contact";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip bg-transparent text-[#f2efe9]">
      <Header />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ActivitySection />
      <Contact />
    </main>
  );
}
