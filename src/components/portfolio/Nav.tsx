import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "./data";

export function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-md bg-background/70 border-b border-border" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
<<<<<<< HEAD
        <a href="#top" className="font-mono text-sm tracking-tight">
          <span className="text-accent">~/</span>shihab
        </a>
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
          {navItems.map((n, i) => (
=======
        <a
          href="#top"
          className="group relative inline-flex items-center gap-2 font-mono text-sm tracking-tight text-foreground transition-transform duration-300 hover:-translate-y-0.5"
        >
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent shadow-[0_0_20px_rgba(88,76,255,0.18)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_26px_rgba(88,76,255,0.3)]">
            <span className="absolute inset-0 rounded-full animate-pulse bg-accent/20" />
            <span className="relative">~/</span>
          </span>
          <span className="relative inline-flex items-center overflow-hidden">
            <span className="text-gradient transition-all duration-300 group-hover:tracking-[0.08em]">
              Md.Shihab Sarar
            </span>
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.22)_45%,transparent_90%)] opacity-0 transition-all duration-500 group-hover:translate-x-full group-hover:opacity-100" />
            <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
          {navItems.map((n) => (
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`px-3 py-2 rounded-md transition-colors hover:text-foreground ${
                active === n.id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
<<<<<<< HEAD
              <span className="text-accent">0{i + 1}.</span> {n.label}
=======
              {n.label}
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="ml-2 px-3 py-2 rounded-md border border-accent/40 text-accent hover:bg-accent/10 transition-colors"
          >
<<<<<<< HEAD
            resume.pdf
=======
            Resume.pdf
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
          </a>
        </nav>
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
          <nav className="flex flex-col p-4 font-mono text-sm">
<<<<<<< HEAD
            {navItems.map((n, i) => (
=======
            {navItems.map((n) => (
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="py-3 text-muted-foreground hover:text-foreground"
              >
<<<<<<< HEAD
                <span className="text-accent">0{i + 1}.</span> {n.label}
=======
                {n.label}
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
              </a>
            ))}
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="mt-2 py-3 text-accent"
            >
              resume.pdf →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}