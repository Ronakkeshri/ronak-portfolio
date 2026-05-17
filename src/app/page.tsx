import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { TerminalSection } from "@/components/terminal-section";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Spotlight } from "@/components/spotlight";
import { FloatingParticles } from "@/components/floating-particles";

export default function Home() {
  return (
    <main className="bg-[#030014] text-gray-400 min-h-screen relative selection:bg-blue-500/30 selection:text-white flex flex-col">
      <Spotlight />
      <FloatingParticles />
      <Navbar />
      <Hero />
      <About />
      <TerminalSection />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}