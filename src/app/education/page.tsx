import type { Metadata } from "next";
import { TechnologyGrid } from "@/components/sections/technology-grid";

export const metadata: Metadata = {
  title: "Education",
};

export default function EducationPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <section className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Academic Background
        </p>

        <h1 className="mt-5 text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
          RK University<span className="text-primary">.</span>
        </h1>

        <p className="mt-4 text-sm text-muted-foreground">
          Gujarat, India
        </p>

        <div className="mt-12 border-y border-border py-8">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
            Bachelor of Technology{" "}
            <span className="text-primary">(BTech)</span>
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Information Technology
          </p>

          <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
            Undergraduate study focused on Information Technology,
            software engineering, and a developing specialization in
            cybersecurity.
          </p>
        </div>

        <dl className="grid gap-6 py-8 sm:grid-cols-2 sm:gap-10">
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Study period
            </dt>
            <dd className="mt-2 font-medium">October 2024 — May 2028</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Expected graduation
            </dt>
            <dd className="mt-2 font-medium">May 2028</dd>
          </div>
        </dl>

        <section className="mt-12 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            University Work
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Languages &amp; tools<span className="text-primary">.</span>
          </h2>

          <div className="mt-8 grid gap-4">
            <article className="border border-border p-6">
              <h3 className="font-medium">Languages I used in university</h3>
              <TechnologyGrid items={["JavaScript", "TypeScript", "C#", "PHP", "Java", "Python", "Dart", "HTML", "CSS", "SQL"]} />
            </article>
            <article className="border border-border p-6">
              <h3 className="font-medium">Frameworks I used in university</h3>
              <TechnologyGrid items={["ASP.NET", "Next.js", "React", "Flutter", "Bootstrap 5", "Tailwind CSS", "Shadcn/ui", "DaisyUI", "Magic UI", "GetUIKit"]} />
            </article>
            <article className="border border-border p-6">
              <h3 className="font-medium">Tools I used in university</h3>
              <TechnologyGrid items={["Git", "GitHub", "MySQL", "MongoDB", "MySQL Workbench", "phpMyAdmin", "Docker", "VS Code", "Visual Studio", "Figma", "Responsively"]} />
            </article>
          </div>
        </section>

        <section className="mt-12 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Future Direction / 2028
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Cybersecurity focus<span className="text-primary">.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
            Cybersecurity is now a primary direction for continued study and
            project work. My goal is to combine Information Technology
            fundamentals with practical knowledge of defensive security,
            responsible testing, and secure application development.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["01", "Foundations", "Networking, operating systems, Linux, and cybersecurity fundamentals"],
              ["02", "Secure Development", "Secure coding, authentication, authorization, and application security"],
              ["03", "Defensive Security", "Threat detection, monitoring, vulnerability management, and incident response"],
              ["04", "Ethical Testing", "Web security, penetration testing fundamentals, and responsible disclosure"],
            ].map(([number, title, text]) => (
              <article key={number} className="border border-border p-6">
                <p className="font-mono text-xs text-muted-foreground">{number}</p>
                <h3 className="mt-3 font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
