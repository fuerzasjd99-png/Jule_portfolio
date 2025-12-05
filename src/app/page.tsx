import ContactSection from "@/components/home/ContactSection";
import HeroSection from "@/components/home/HeroSection";
import SkillsSection from "@/components/home/SkillsSection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <SkillsSection />
      <ContactSection />
    </div>
  );
}
