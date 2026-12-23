import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import AiTools from "@/components/AiTools";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:font-medium focus:text-[var(--accent-contrast)]"
      >
        Skip to projects
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <AiTools />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
