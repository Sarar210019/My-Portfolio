import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import {
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Education,
  Contact,
  Footer,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Md. Shihab Sarar — Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Md. Shihab Sarar, a Computer Science graduate from BRAC University building responsive full-stack web apps and ML projects.",
      },
      { property: "og:title", content: "Md. Shihab Sarar — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "CSE graduate building responsive web apps and ML projects. React · Node.js · Python.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
