import {
  Blocks,
  Code2,
  Database,
  Layers,
  MonitorSmartphone,
  Network,
  Palette,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type TechnologyGridProps = {
  items: string[];
};

const icons: Record<string, string> = {
  "JavaScript": "javascript/javascript-original.svg",
  "TypeScript": "typescript/typescript-original.svg",
  "C#": "csharp/csharp-original.svg",
  "PHP": "php/php-original.svg",
  "Dart": "dart/dart-original.svg",
  "HTML": "html5/html5-original.svg",
  "CSS": "css3/css3-original.svg",
  "Java": "java/java-original.svg",
  "Python": "python/python-original.svg",
  "ASP.NET": "dot-net/dot-net-original.svg",
  "SignalR": "dot-net/dot-net-original.svg",
  "PDO": "php/php-original.svg",
  "React": "react/react-original.svg",
  "Next.js": "nextjs/nextjs-original.svg",
  "Node.js": "nodejs/nodejs-original.svg",
  "Flutter": "flutter/flutter-original.svg",
  "Bootstrap 5": "bootstrap/bootstrap-original.svg",
  "Bootstrap Icons": "bootstrap/bootstrap-original.svg",
  "Tailwind CSS": "tailwindcss/tailwindcss-original.svg",
  "MongoDB": "mongodb/mongodb-original.svg",
  "Git": "git/git-original.svg",
  "GitHub": "github/github-original.svg",
  "MySQL": "mysql/mysql-original.svg",
  "MySQL Workbench": "mysql/mysql-original.svg",
  "phpMyAdmin": "php/php-original.svg",
  "PostgreSQL": "postgresql/postgresql-original.svg",
  "Visual Studio": "visualstudio/visualstudio-original.svg",
  "VS Code": "vscode/vscode-original.svg",
  "Docker": "docker/docker-original.svg",
  "Figma": "figma/figma-original.svg",
};

const fallbackIcons: Record<string, LucideIcon> = {
  SQL: Database,
  REST: Network,
  "Shadcn/ui": Blocks,
  DaisyUI: Blocks,
  "Magic UI": Sparkles,
  GetUIKit: Layers,
  Responsively: MonitorSmartphone,
  "Tailwind CSS": Palette,
};

export function TechnologyGrid({ items }: TechnologyGridProps) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {items.map((item) => {
        const icon = icons[item];
        const FallbackIcon = fallbackIcons[item] ?? Code2;

        return (
          <span
            key={item}
            className="inline-flex items-center gap-3 border border-border bg-background px-3 py-2 text-sm shadow-sm transition-colors hover:bg-accent/40"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-border/70 bg-white p-1.5">
              {icon ? (
                // Devicon provides stable, public SVG assets for technology names.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}`}
                  alt=""
                  width="24"
                  height="24"
                  className="h-6 w-6 object-contain"
                  loading="lazy"
                />
              ) : (
                <FallbackIcon
                  aria-hidden="true"
                  size={22}
                  className="text-primary"
                />
              )}
            </span>
            <span className="font-medium text-foreground">{item}</span>
          </span>
        );
      })}
    </div>
  );
}
