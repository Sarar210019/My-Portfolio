<<<<<<< HEAD
import { ArrowUpRight, Download, Mail, MapPin, Phone, Github, Linkedin } from "lucide-react";
=======
import { type FormEvent } from "react";
import { ArrowUpRight, Download, Mail, MapPin, Phone, Github, Linkedin, Globe } from "lucide-react";
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
import { useReveal } from "@/hooks/use-reveal";
import {
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "./data";

<<<<<<< HEAD
function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-10 reveal">
      <span className="font-mono text-xs text-accent">// {index}</span>
=======
function SectionLabel({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mb-10 reveal">
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
      <h2 className="font-mono text-2xl md:text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      <span className="flex-1 h-px bg-border" />
    </div>
  );
}

<<<<<<< HEAD
=======
function getLinkIcon(label: string) {
  if (label.toLowerCase().includes("github")) return <Github size={16} />;
  if (label.toLowerCase().includes("google") || label.toLowerCase().includes("colab")) return <Globe size={16} />;
  return <Globe size={16} />;
}

>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
export function Hero() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="top" ref={ref} className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_75%)]" />
      <div aria-hidden className="absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[680px] rounded-full bg-accent/20 blur-[120px]" />
<<<<<<< HEAD
      <div className="relative mx-auto max-w-6xl px-6">
        <p className="reveal font-mono text-xs text-accent mb-6">
          // available for full-time roles
        </p>
        <h1 className="reveal font-mono text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
          {profile.name}.
        </h1>
        <h2 className="reveal mt-3 text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight text-muted-foreground">
          <span className="text-gradient">{profile.role}</span> in the making.
        </h2>
        <p className="reveal mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
          {profile.tagline}
        </p>
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm text-accent-foreground hover:bg-accent/90 transition-colors glow-accent"
          >
            view projects
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm hover:border-accent/60 hover:text-accent transition-colors"
          >
            <Download size={16} /> resume.pdf
          </a>
        </div>
        <div className="reveal mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-accent" />{profile.location}</span>
          <a className="inline-flex items-center gap-2 hover:text-foreground" href={`mailto:${profile.email}`}><Mail size={14} className="text-accent" />{profile.email}</a>
          <a className="inline-flex items-center gap-2 hover:text-foreground" href={`tel:${profile.phone}`}><Phone size={14} className="text-accent" />{profile.phone}</a>
=======
      <div className="relative mx-auto max-w-6xl px-6 grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-center">
        <div>
          <h1 className="reveal font-mono text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
            {profile.name}
          </h1>
          <h2 className="reveal mt-3 text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight text-muted-foreground">
            <span className="text-gradient">{profile.role}</span>
          </h2>
          <p className="reveal mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
            {profile.tagline}
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm text-accent-foreground hover:bg-accent/90 transition-colors glow-accent"
            >
              View Projects
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 font-mono text-sm hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Download size={16} /> Resume.pdf
            </a>
          </div>
          <div className="reveal mt-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-accent" />{profile.location}</span>
            <a className="inline-flex items-center gap-2 hover:text-foreground" href={`mailto:${profile.email}`}><Mail size={14} className="text-accent" />{profile.email}</a>
            <a className="inline-flex items-center gap-2 hover:text-foreground" href={`tel:${profile.phone}`}><Phone size={14} className="text-accent" />{profile.phone}</a>
          </div>
        </div>
        <div className="reveal flex justify-center lg:justify-end">
          <div className="profile-ring relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
            <div className="profile-ring-inner absolute inset-0 rounded-full overflow-hidden border border-border/40 bg-card/80">
              <img
                src={profile.image}
                alt={profile.name}
                className="absolute left-[50%] top-[0%] h-full w-full -translate-x-[50.5%] object-cover"
              />
            </div>
          </div>
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
        </div>
      </div>
    </section>
  );
}

export function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
<<<<<<< HEAD
        <SectionLabel index="01" title="about" />
=======
        <SectionLabel title="About" />
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
        <div className="grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3 space-y-4 text-muted-foreground leading-relaxed reveal">
            <p>
              I'm a Computer Science and Engineering student at <span className="text-foreground">BRAC University</span>,
              graduating June 2026. I build full-stack web applications and explore machine
              learning for healthcare and behavioral problems.
            </p>
            <p>
              My toolkit centers on <span className="text-foreground">React, Node.js, and Python</span>.
              I care about responsive interfaces, clean API design, and systems that stay
              reliable under real-world load.
            </p>
            <p>
              Outside of code I've led 100+ member teams at BRAC EDF and managed remote
              teams of 30+ at GAO Tek — experience that shaped how I plan, communicate,
              and ship.
            </p>
          </div>
          <div className="md:col-span-2 reveal">
            <div className="rounded-xl border border-border bg-card p-6 font-mono text-xs space-y-3">
<<<<<<< HEAD
              <div className="flex justify-between"><span className="text-muted-foreground">role</span><span>Full-Stack Developer</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">degree</span><span>B.Sc. CSE</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">university</span><span>BRAC University</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">graduating</span><span>Jun 2026</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">location</span><span>Dhaka, BD</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">status</span><span className="text-accent">open to work</span></div>
=======
              <div className="flex justify-between"><span className="text-muted-foreground">Role</span><span>Full-Stack Developer</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Degree</span><span>B.Sc. CSE</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">University</span><span>BRAC University</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span>Dhaka, BD</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><span className="text-accent">Open to Work</span></div>
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="skills" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
<<<<<<< HEAD
        <SectionLabel index="02" title="skills" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((g) => (
            <div key={g.label} className="reveal rounded-xl border border-border bg-card p-6 hover:border-accent/40 transition-colors">
              <p className="font-mono text-xs text-accent mb-4">// {g.label.toLowerCase()}</p>
=======
        <SectionLabel title="Skills" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((g) => (
            <div key={g.label} className="reveal rounded-xl border border-border bg-card p-6 hover:border-accent/40 transition-colors">
              <p className="font-mono text-xs text-accent mb-4"> {g.label}</p>
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-mono">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="projects" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
<<<<<<< HEAD
        <SectionLabel index="03" title="projects" />
=======
        <SectionLabel title="Projects" />
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="reveal group relative rounded-xl border border-border bg-card p-6 md:p-7 hover:border-accent/50 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <div className="flex gap-3">
                  {p.links?.map((l) => (
                    <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent transition-colors" aria-label={l.label}>
<<<<<<< HEAD
                      <Github size={16} />
=======
                      {getLinkIcon(l.label)}
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
                    </a>
                  ))}
                </div>
              </div>
              <h3 className="font-mono text-lg font-semibold group-hover:text-accent transition-colors">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.blurb}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground/90">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-2"><span className="text-accent mt-1">▸</span>{b}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent/10 text-accent border border-accent/20">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="experience" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
<<<<<<< HEAD
        <SectionLabel index="04" title="experience" />
=======
        <SectionLabel title="Experience" />
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
        <ol className="relative border-l border-border ml-2 space-y-10">
          {experience.map((e) => (
            <li key={e.org} className="reveal pl-6 relative">
              <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_4px_oklch(0.58_0.22_277/0.15)]" />
              <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
              <h3 className="mt-1 font-mono text-base font-semibold">
                {e.role} <span className="text-muted-foreground font-normal">@ {e.org}</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground leading-relaxed">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-accent mt-1">▸</span>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Education() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="education" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
<<<<<<< HEAD
        <SectionLabel index="05" title="education" />
=======
        <SectionLabel title="Education" />
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
        <div className="grid md:grid-cols-3 gap-4">
          {education.map((e) => (
            <div key={e.school} className="reveal rounded-xl border border-border bg-card p-6">
              <p className="font-mono text-xs text-accent mb-3">{e.period}</p>
              <h3 className="font-mono text-sm font-semibold">{e.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{e.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const ref = useReveal<HTMLElement>();
<<<<<<< HEAD
  return (
    <section id="contact" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <SectionLabel index="06" title="contact" />
=======

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim() ?? "";
    const senderEmail = formData.get("email")?.toString().trim() ?? "";
    const message = formData.get("message")?.toString().trim() ?? "";

    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <SectionLabel title="Contact" />
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
        <div className="reveal max-w-2xl mx-auto">
          <h3 className="font-mono text-3xl md:text-5xl font-bold tracking-tight">
            Let's build <span className="text-gradient">something</span>.
          </h3>
          <p className="mt-4 text-muted-foreground">
            I'm currently looking for full-time software engineering roles. The fastest way
            to reach me is email — I reply within a day.
          </p>
<<<<<<< HEAD
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 mt-8 rounded-md bg-accent px-6 py-3 font-mono text-sm text-accent-foreground hover:bg-accent/90 transition-colors glow-accent"
          >
            <Mail size={16} /> {profile.email}
          </a>
=======
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-xl border border-border bg-card/70 p-6 text-left"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-mono text-muted-foreground" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-md border border-border bg-background/90 px-3 py-2 text-sm text-foreground outline-none ring-0 placeholder:text-muted-foreground/70 autofill:bg-background/90 autofill:text-foreground"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-mono text-muted-foreground" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-md border border-border bg-background/90 px-3 py-2 text-sm text-foreground outline-none ring-0 placeholder:text-muted-foreground/70 autofill:bg-background/90 autofill:text-foreground"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-sm font-mono text-muted-foreground" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full rounded-md border border-border bg-background/90 px-3 py-2 text-sm text-foreground outline-none ring-0 placeholder:text-muted-foreground/70"
              />
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-sm text-accent-foreground hover:bg-accent/90 transition-colors"
            >
              <Mail size={16} /> Send Message
            </button>
          </form>
>>>>>>> 2f10a22 (Polished portfolio and deployment-ready updates)
          <div className="mt-10 flex justify-center gap-6 font-mono text-xs text-muted-foreground">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent transition-colors">
              <Linkedin size={14} /> linkedin
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent transition-colors">
              <Github size={14} /> github
            </a>
            <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-2 hover:text-accent transition-colors">
              <Phone size={14} /> {profile.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row gap-3 items-center justify-between font-mono text-xs text-muted-foreground">
        <span>© {new Date().getFullYear()} Md. Shihab Sarar</span>
        <a href="#top" className="hover:text-accent transition-colors">back to top ↑</a>
      </div>
    </footer>
  );
}