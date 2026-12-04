/**
 * Home page (Server Component) — composes the portfolio sections.
 * All content is static and renders to HTML at build time.
 */
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience, Education } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Contact />
    </main>
  );
}
