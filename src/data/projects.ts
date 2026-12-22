
export type Project = {
  slug: string;
  title: string;
  description: string;
  overview: string;
  technologies: string[];
  github: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "unihub",
    title: "UniHub — University Resource Hub",
    description:
      "A university resource and learning management platform with dedicated portals for students, lecturers, and administrators. It brings course materials, assignments, quizzes, attendance, grades, and academic administration into one system.",
    overview:
      "UniHub connects academic learning and administration across student, lecturer, and administrator workflows.",
    technologies: [
      "PHP",
      "MySQL",
      "PDO",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap 5",
      "Bootstrap Icons",
    ],
    github: "https://github.com/chidozie-daniel/university-resource-hub-latest",
  },
  {
    slug: "nexgen-cms",
    title: "NexGen Solutions CMS",
    description:
      "A company management system for organizing operations, internal modules, and administrative workflows through a responsive Bootstrap 5 interface and PHP backend.",
    overview:
      "NexGen Solutions CMS is a full-stack university project built to bring common company management activities into one server-rendered application.",
    technologies: ["PHP", "MySQL", "Bootstrap 5", "JavaScript"],
    github: "https://github.com/chidozie-daniel/nexgen-solutions-CMS",
    liveUrl: "https://nexgen-solutions.free.nf",
  },
  {
    slug: "relay-chat",
    title: "Relay Chat",
    description:
      "A real-time university chat application built with ASP.NET and C#, using SignalR-style messaging patterns and a structured MVC architecture.",
    overview:
      "Relay Chat explores user communication and server-side application architecture with a C# ASP.NET web application and JavaScript interface.",
    technologies: ["C#", "ASP.NET", "JavaScript", "SignalR"],
    github: "https://github.com/chidozie-daniel/relay-chat-latest-web",
  },
  {
    slug: "park-ease",
    title: "Park Ease",
    description:
      "A cross-platform parking management application with Flutter interfaces and a MySQL-backed server for tracking parking availability and operations.",
    overview:
      "Park Ease is a cross-platform parking application that combines a Dart and Flutter client with MySQL-backed server components.",
    technologies: ["Flutter", "Dart", "MySQL", "REST"],
    github: "https://github.com/chidozie-daniel/park_ease-mysql",
  },
  {
    slug: "soac-rku",
    title: "SOAC-RKU",
    description:
      "A student organization and club activity platform with discovery, membership, participation, XP, and virtual coin features.",
    overview:
      "SOAC-RKU supports student organizations and clubs at RK University through discovery, participation, and gamified engagement workflows.",
    technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap 5"],
    github: "https://github.com/chidozie-daniel/SOAC-RKU",
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A personal portfolio and project showcase built with Next.js, React, and TypeScript.",
    overview:
      "This portfolio presents my background, selected projects, and technical work through a fast, responsive Next.js application.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/chidozie-daniel/portfolio-website",
  },
];
