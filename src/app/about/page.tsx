import type { Metadata } from "next";
import { TechnologyGrid } from "@/components/sections/technology-grid";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:py-24">
      <section className="grid gap-12 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            About Me
          </p>
          <h1 className="mt-5 text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
            Building with curiosity,
            <br />
            learning with purpose
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            I&apos;m Daniel Chidozie, an Information Technology student at RK
            University and an aspiring full-stack software developer. I enjoy
            turning practical ideas into applications that are useful,
            understandable, and thoughtfully structured. From now through
            graduation in 2028, I&apos;m also focusing my growth toward
            cybersecurity.
          </p>
        </div>

        <aside className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Currently
          </p>
          <p className="mt-3 font-medium">BTech Information Technology</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            RK University, Gujarat
          </p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Interests
          </p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Full-stack development, software engineering, web technologies,
            artificial intelligence, and cybersecurity
          </p>
        </aside>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              My Approach
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-tight">
              Learn, build, improve<span className="text-primary">.</span>
            </h2>
          </div>
          <div className="space-y-5 leading-7 text-muted-foreground">
            <p>
              My development journey has been shaped by university projects,
              independent learning, and a growing interest in how software
              systems connect users, data, and business workflows.
            </p>
            <p>
              I focus on strengthening my fundamentals while expanding into
              modern JavaScript, React, Node.js, databases, and .NET.
              Each project is an opportunity to improve code quality,
              problem-solving, and the user experience.
            </p>
            <p>
              My current direction is cybersecurity: building on my software
              engineering foundation to learn secure coding, networking,
              system administration, threat analysis, and ethical security
              testing in the long term.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Technical Profile
        </p>
        <h2 className="mt-3 text-3xl font-medium tracking-tight">
          Languages &amp; technologies<span className="text-primary">.</span>
        </h2>

        <div className="mt-10 grid gap-4">
          <article className="border border-border p-6">
            <h3 className="font-medium">Languages I used in university</h3>
            <TechnologyGrid items={["JavaScript", "TypeScript", "C#", "PHP", "Java", "Python", "Dart", "HTML", "CSS", "SQL"]} />
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Frameworks I used in university</h3>
            <TechnologyGrid items={["ASP.NET", "React", "Next.js", "Node.js", "Flutter", "Bootstrap 5", "Tailwind CSS", "Shadcn/ui", "DaisyUI", "Magic UI", "GetUIKit"]} />
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Tools I used in university</h3>
            <TechnologyGrid items={["Git", "GitHub", "MySQL", "MongoDB", "MySQL Workbench", "phpMyAdmin", "Docker", "VS Code", "Visual Studio", "Figma", "Responsively"]} />
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Areas of interest</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Full-stack development", "Database design", "REST APIs", "Software architecture", "Artificial intelligence", "Cybersecurity"].map((item) => (
                <span key={item} className="border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground">
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            ["01", "Curiosity", "Keep learning, explore new tools, and understand why solutions work."],
            ["02", "Craft", "Build clear interfaces and maintainable systems instead of just making features run."],
            ["03", "Purpose", "Create practical software that solves real problems for real users."],
          ].map(([number, title, text]) => (
            <article key={number}>
              <p className="font-mono text-xs text-muted-foreground">{number}</p>
              <h3 className="mt-4 text-xl font-medium">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
