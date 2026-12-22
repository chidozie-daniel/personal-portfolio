
import Link from "next/link";
import { ArrowDown, ArrowUpRight, UserRound } from "lucide-react";
import { Typewriter } from "@/components/sections/typewriter";
import { ProjectCard } from "@/components/sections/project-card";
import { TechnologyGrid } from "@/components/sections/technology-grid";

export default function Home() {
  return (
    <>
    <section className="mx-auto grid min-h-[75vh] max-w-5xl gap-12 px-6 py-20 md:grid-cols-[minmax(0,1.25fr)_minmax(260px,0.75fr)] md:items-center md:py-24">
      <div className="max-w-3xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Information Technology Student
        </p>

        <h1 className="text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
          Hello, I&apos;m{" "}
          <span className="hero-name whitespace-normal px-2 py-0.5 text-foreground sm:whitespace-nowrap">
            Chidozie Daniel
            {" "}
            <span
              aria-hidden="true"
              className="hero-cursor inline-block h-[0.9em] w-px translate-y-0.5 bg-primary"
            />
          </span>
          <br />
          I build thoughtful digital experiences.
        </h1>

        <div className="mt-8">
          <Typewriter />
        </div>

        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
          I&apos;m an Information Technology student focused on
          software engineering and modern web technologies, with a
          growing commitment to cybersecurity through graduation in 2028.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View Projects
            <ArrowUpRight size={16} />
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
          >
            More About Me
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <figure className="mx-auto w-full max-w-[280px] md:max-w-[340px]">
        <div className="aspect-square border border-border bg-muted/40 p-3">
          <div className="grid h-full place-items-center border border-dashed border-border">
            <div className="flex flex-col items-center text-center">
              <span className="grid h-20 w-20 place-items-center rounded-full border border-border bg-background text-muted-foreground">
                <UserRound aria-hidden="true" size={34} strokeWidth={1.25} />
              </span>
              <span className="mt-5 text-sm font-medium">Profile photo</span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Square crop / 1:1
              </span>
            </div>
          </div>
        </div>
        <figcaption className="sr-only">
          Placeholder for a square profile photo.
        </figcaption>
      </figure>

      <div className="flex items-center gap-2 text-xs text-muted-foreground md:col-span-2">
        <ArrowDown size={14} />
        Scroll to explore
      </div>
    </section>

<section className="mx-auto max-w-5xl px-6 py-16">
  <div className="grid gap-8 border-y border-border py-10 md:grid-cols-[220px_1fr]">
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Selected Technologies
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        A snapshot of tools I work with; each project uses its own combination.
      </p>
    </div>
    <TechnologyGrid
      items={[
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "C#",
        "ASP.NET",
        "PHP",
        "MySQL",
        "PostgreSQL",
      ]}
    />
  </div>
</section>

<section className="mx-auto max-w-5xl px-6 pb-16">
  <div className="grid gap-8 border-b border-border pb-12 md:grid-cols-[220px_1fr]">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
      Future Direction
    </p>
    <div>
      <h2 className="text-3xl font-medium tracking-tight">
        Cybersecurity focus through 2028<span className="text-primary">.</span>
      </h2>
      <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
        Building on software engineering fundamentals, I&apos;m developing
        toward secure applications, networking, defensive security,
        vulnerability analysis, and ethical security testing.
      </p>
    </div>
  </div>
</section>

<section className="mx-auto max-w-5xl px-6 py-20">
  <div className="mb-10 flex items-end justify-between">
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Selected Work
      </p>
      <h2 className="mt-3 text-3xl font-medium tracking-tight">
        Projects<span className="text-primary">.</span>
      </h2>
    </div>

    <Link
      href="/projects"
      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      View all projects →
    </Link>
  </div>

  <ProjectCard
    number="01"
    title="UniHub — University Resource Hub"
    description="A university resource and learning management platform with dedicated portals for students, lecturers, and administrators. It brings course materials, assignments, quizzes, attendance, grades, and academic administration into one system."
    technologies={["PHP", "MySQL", "PDO", "JavaScript", "Bootstrap 5"]}
    href="/projects/unihub"
    github="https://github.com/chidozie-daniel/university-resource-hub-latest"
  />
  <ProjectCard
    number="02"
    title="NexGen Solutions CMS"
    description="A university company management system with PHP, MySQL, Bootstrap 5, and JavaScript for organizing operational and administrative workflows."
    technologies={["PHP", "MySQL", "Bootstrap 5", "JavaScript"]}
    href="/projects/nexgen-cms"
    github="https://github.com/chidozie-daniel/nexgen-solutions-CMS"
  />
  <ProjectCard
    number="03"
    title="Relay Chat"
    description="A C# and ASP.NET university chat application exploring real-time communication, messaging, and server-side web architecture."
    technologies={["C#", "ASP.NET", "JavaScript", "SignalR"]}
    href="/projects/relay-chat"
    github="https://github.com/chidozie-daniel/relay-chat-latest-web"
  />
</section>
</>
  );
}
