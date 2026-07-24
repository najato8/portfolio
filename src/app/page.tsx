import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { PageBackground } from "@/components/page-background";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Education } from "@/components/sections/education";
import { Beyond } from "@/components/sections/beyond";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <PageBackground />
      <ScrollProgress />
      <SmoothScroll />
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
