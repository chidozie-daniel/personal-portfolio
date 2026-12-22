import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";
import { TechnologyGrid } from "@/components/sections/technology-grid";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:py-24">
      <header className="max-w-3xl">
        <p className="editorial-label font-mono text-xs uppercase tracking-[0.2em]">
          Selected Work
        </p>
        <h1 className="mt-5 text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
          Projects<span className="text-primary">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          University applications and practical software experiments spanning
          full-stack web development, mobile applications, messaging, and
          academic platforms.
        </p>
      </header>
      {projects.length > 0 && (
        <div className="mt-16 border-t border-border">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="project-card group border-b border-border px-1 py-8 transition-colors hover:bg-accent/30 sm:px-4 sm:py-10"
            >
              <div className="grid gap-6 sm:grid-cols-[48px_minmax(0,1fr)] lg:grid-cols-[64px_minmax(0,1.2fr)_minmax(260px,0.8fr)] lg:items-center">
                <p className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <div>
                  {project.slug === "unihub" && (
                    <p className="editorial-label font-mono text-[10px] uppercase tracking-[0.18em]">
                      Featured case study
                    </p>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`mt-2 inline-flex items-center gap-2 text-2xl font-medium tracking-tight transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-3xl ${
                      project.slug !== "unihub" ? "project-title-rule" : ""
                    }`}
                  >
                    {project.title}
                    <span aria-hidden="true" className="text-sm text-primary transition-transform group-hover:translate-x-1">
                      ↗
                    </span>
                  </Link>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-5 text-xs">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-medium transition-colors hover:text-primary"
                    >
                      View project details
                    </Link>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      GitHub repository
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="editorial-label font-mono text-[10px] uppercase tracking-[0.18em]">
                    Built with
                  </p>
                  <TechnologyGrid items={project.technologies} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
