import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Journey } from "@/components/sections/journey";
import { Engagement } from "@/components/sections/engagement";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <Engagement />
      </main>
      <Contact />
    </>
  );
}
