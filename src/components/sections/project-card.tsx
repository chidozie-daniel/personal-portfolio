
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TechnologyGrid } from "@/components/sections/technology-grid";

type ProjectCardProps = {
    number: string;
    title: string;
    description: string;
    technologies: string[];
    href: string;
    github: string;
};

export function ProjectCard({
    number,
    title,
    description,
    technologies,
    href,
    github,
}: ProjectCardProps) {
    return (
        <article className="project-card group border-t border-border py-7">
            <div className="grid gap-5 sm:grid-cols-[80px_1fr]">
                <p className="font-mono text-xs text-muted-foreground">
                    {number}
                </p>

                <div>
                    <h3 className="text-xl font-medium tracking-tight">
                        {title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                        {description}
                    </p>

                    <TechnologyGrid items={technologies} />

                    <div className="mt-6 flex gap-6 text-sm">
                        <Link
                            href={href}
                            className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                        >
                            Case study <ArrowUpRight size={14} />
                        </Link>

                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            GitHub <ArrowUpRight size={14} />
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}
