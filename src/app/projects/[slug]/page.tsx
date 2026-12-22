
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { UniHubERD } from "@/components/sections/unihub-erd";
import { UniHubRelationshipMap } from "@/components/sections/unihub-relationship-map";
import { TechnologyGrid } from "@/components/sections/technology-grid";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project?.title ?? "Project",
  };
}

export default function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  if (slug !== "unihub") {
    return (
      <main className="mx-auto w-full max-w-5xl px-6 py-16">
        <Link
          href="/projects"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to projects
        </Link>

        <header className="mt-16 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Selected Project
          </p>
          <h1 className="mt-5 text-5xl font-medium tracking-tight sm:text-7xl">
            {project.title}<span className="text-primary">.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View on GitHub
              <span aria-hidden="true">↗</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-primary"
              >
                Visit project
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </header>

        <section className="mt-20 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Project Overview
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            About the project<span className="text-primary">.</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
            {project.overview}
          </p>
        </section>

        <section className="mt-20 border-t border-border pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Under the Hood
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Technology Stack<span className="text-primary">.</span>
          </h2>
          <TechnologyGrid items={project.technologies} />
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <Link
        href="/projects"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back to projects
      </Link>

      <header className="mt-16 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Case Study / 01
        </p>

        <h1 className="mt-5 text-5xl font-medium tracking-tight sm:text-7xl">
          {project.title}<span className="text-primary">.</span>
        </h1>

        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          {project.description}
        </p>
      </header>

      <section className="mt-20 border-t border-border pt-10">
        <h2 className="text-2xl font-medium tracking-tight">
          Project Overview
        </h2>

        <p className="mt-6 max-w-3xl leading-8 text-muted-foreground">
          UniHub is a university resource and learning management
          platform designed to bring essential academic activities
          into one connected system. It provides separate
          environments for students, lecturers, and administrators,
          supporting the management of learning materials,
          assignments, assessments, attendance, and academic
          records.
        </p>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Context
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Problem &amp; Objectives<span className="text-primary">.</span>
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            University learning and administration involve connected work
            across courses, learning materials, assessments and academic
            records. UniHub brings these workflows together in one system,
            with tools for students, lecturers and administrators.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="border border-border p-6">
            <h3 className="font-medium">Support student learning</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Provide access to enrolled courses, learning materials,
              assignments, quizzes, attendance and results.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Enable lecturer workflows</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Support course resources, assignment and quiz creation,
              submission grading and student progress review.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Organize academic administration</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Provide administration tools for users, departments, programs,
              courses, enrolments, attendance and reports.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Connect academic records</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Bring course activity and related records—such as submissions,
              grades and learning progress—into a shared relational system.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Functionality
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Key Features<span className="text-primary">.</span>
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            UniHub provides dedicated tools for each academic role,
            creating a shared environment for managing university
            learning activities.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-medium">01 / Student Portal</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
              <li>Course enrolment and learning materials</li>
              <li>Assignment submissions</li>
              <li>Online quizzes and results</li>
              <li>Attendance and timetable</li>
              <li>Grades and academic progress</li>
              <li>Announcements and profile management</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">02 / Lecturer Portal</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
              <li>Course and module management</li>
              <li>Learning resource uploads</li>
              <li>Assignment and quiz creation</li>
              <li>Quiz question management</li>
              <li>Student submission grading</li>
              <li>Student progress and announcements</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">03 / Administrator Portal</h3>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-muted-foreground">
              <li>User and role management</li>
              <li>Department and programme management</li>
              <li>Course and enrolment administration</li>
              <li>Attendance and timetable management</li>
              <li>Announcements and reports</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            In the Application
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Application Screenshots<span className="text-primary">.</span>
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            A look at the student, lecturer and administrator portals, alongside
            a course workspace and the shared sign-in screen.
          </p>
        </div>

        <figure className="mt-10">
          <div className="overflow-hidden border border-border bg-muted/30">
            <Image
              src="/images/unihub/student-dashboard.png"
              alt="UniHub student dashboard showing course progress, an assignment and an available quiz"
              width={1440}
              height={950}
              sizes="(max-width: 1072px) 100vw, 1024px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Student dashboard — course progress and learning activities.
          </figcaption>
        </figure>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <figure>
            <div className="overflow-hidden border border-border bg-muted/30">
              <Image
                src="/images/unihub/lecturer-dashboard.png"
                alt="UniHub lecturer dashboard showing teaching totals and a submission awaiting grading"
                width={1440}
                height={820}
                sizes="(max-width: 768px) 100vw, 512px"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Lecturer dashboard — course teaching and grading queue.
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden border border-border bg-muted/30">
              <Image
                src="/images/unihub/admin-dashboard.png"
                alt="UniHub administrator dashboard showing institutional totals for students, lecturers, courses, departments and programmes"
                width={1440}
                height={500}
                sizes="(max-width: 768px) 100vw, 512px"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Administrator dashboard — institutional statistics.
            </figcaption>
          </figure>
        </div>

        <figure className="mt-8">
          <div className="overflow-hidden border border-border bg-muted/30">
            <Image
              src="/images/unihub/course-materials.png"
              alt="UniHub course workspace showing course progress, learning modules and resource materials"
              width={1440}
              height={1100}
              sizes="(max-width: 1072px) 100vw, 1024px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Course materials — modules, resources, assignments and quizzes.
          </figcaption>
        </figure>

        <figure className="mt-8 max-w-3xl">
          <div className="overflow-hidden border border-border bg-muted/30">
            <Image
              src="/images/unihub/login.png"
              alt="UniHub sign-in screen with student, lecturer and administrator role options"
              width={1440}
              height={760}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Login — one sign-in screen for all three roles.
          </figcaption>
        </figure>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Under the Hood
          </p>

          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Technology Stack<span className="text-primary">.</span>
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            UniHub uses a traditional server-rendered web architecture,
            combining PHP for application logic, MySQL for persistent
            storage, and browser technologies for its user interface.
          </p>
        </div>

        <TechnologyGrid items={project.technologies} />

        <div className="mt-10 divide-y divide-border border-y border-border">
          <div className="grid gap-3 py-6 sm:grid-cols-[180px_1fr]">
            <h3 className="font-medium">Frontend</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              HTML, CSS, Bootstrap 5, JavaScript and Bootstrap Icons.
            </p>
          </div>

          <div className="grid gap-3 py-6 sm:grid-cols-[180px_1fr]">
            <h3 className="font-medium">Backend</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              PHP handles application logic, authentication,
              role-based access and server-side operations.
            </p>
          </div>

          <div className="grid gap-3 py-6 sm:grid-cols-[180px_1fr]">
            <h3 className="font-medium">Database</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              MySQL stores users, courses, enrolments, assessments,
              attendance and other academic records.
            </p>
          </div>

          <div className="grid gap-3 py-6 sm:grid-cols-[180px_1fr]">
            <h3 className="font-medium">Database Access</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              PHP Data Objects (PDO) provides database connectivity
              and prepared-statement support.
            </p>
          </div>

          <div className="grid gap-3 py-6 sm:grid-cols-[180px_1fr]">
            <h3 className="font-medium">Architecture</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              Procedural PHP with shared authentication, configuration
              and layout components, organised into role-specific areas.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Engineering
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Engineering Decisions<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="border border-border p-6">
            <h3 className="font-medium">PHP — Server-side Application Logic</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              PHP handles application logic, form processing and sessions, and
              renders pages on the server.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">MySQL — Relational Data Management</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The relational database organizes users, courses, enrolments,
              assessments and academic records, with foreign keys connecting
              related data.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">PDO — Database Access</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              PDO provides a consistent database access layer; prepared
              statements are used in reviewed database queries.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Role-based Access Control</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Student, lecturer and administrator roles have different portals
              and access to functionality relevant to their responsibilities.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Implementation
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Technical Challenges &amp; Solutions
            <span className="text-primary">.</span>
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            These challenges are evident in the application&apos;s workflows
            and implementation; they describe engineering constraints in the
            code, not unverified development experiences.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="border border-border p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Data consistency
            </p>
            <h3 className="mt-3 font-medium">
              Creating a student across related records
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Registration creates both a user account and a student record.
              A partial write could leave the account without its student
              details, so <code className="font-mono text-xs">register.php</code>
              wraps both inserts in a database transaction and rolls back on
              failure.
            </p>
          </article>

          <article className="border border-border p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Scoped access
            </p>
            <h3 className="mt-3 font-medium">
              Keeping course activity within its role and enrolment
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Course materials and grading involve records owned by particular
              students or lecturers. The materials page checks active student
              enrolment before loading a course, and{" "}
              <code className="font-mono text-xs">grade_submission.php</code>
              scopes a submission lookup to the current lecturer&apos;s
              assignment.
            </p>
          </article>

          <article className="border border-border p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Relational workflows
            </p>
            <h3 className="mt-3 font-medium">
              Bringing course content together
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              A course view combines modules, resources, assignments,
              submissions and quizzes stored in separate tables. The student
              materials page loads these through related prepared queries and
              groups resources by module for display.
            </p>
          </article>

          <article className="border border-border p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Stateful assessment
            </p>
            <h3 className="mt-3 font-medium">
              Managing a multi-step quiz attempt
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Quiz progress spans multiple requests.{" "}
              <code className="font-mono text-xs">take_quiz.php</code> keeps
              the attempt ID, current question and answers in the session, then
              writes answers and score in a transaction when submitted.
            </p>
            <p className="mt-3 border-l-2 border-primary/40 pl-3 text-xs leading-6 text-muted-foreground">
              The countdown is client-side and starts anew when the page loads;
              the server does not validate the quiz deadline on submission.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Reflection
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Lessons Learned &amp; Future Improvements
            <span className="text-primary">.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-medium">Lessons Learned</h3>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">
                  Relational data design:
                </span>{" "}
                related academic records need clear links so course activity
                can be retrieved together while preserving data consistency.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Role-based access:
                </span>{" "}
                separate student, lecturer and administrator workflows need
                both role checks and resource-specific scope, such as enrolment
                or lecturer ownership.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Transactions:
                </span>{" "}
                operations that write dependent records, such as registration
                and quiz submission, should commit or roll back as a unit.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Session management:
                </span>{" "}
                sessions support authenticated state and multi-step quiz
                progress across separate HTTP requests.
              </li>
              <li>
                <span className="font-medium text-foreground">
                  Multi-role PHP organization:
                </span>{" "}
                shared authentication helpers and role-specific portal
                directories keep common access logic reusable while separating
                each role&apos;s workflows.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium">Future Improvements</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              These are proposed improvements; they are not described as
              features currently implemented.
            </p>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-muted-foreground">
              <li>
                Add CSRF protection to state-changing form submissions.
              </li>
              <li>
                Strengthen upload validation, including checks appropriate to
                each allowed file type.
              </li>
              <li>
                Regenerate the session ID after successful login.
              </li>
              <li>
                Enforce quiz deadlines on the server, rather than relying on
                the client-side countdown.
              </li>
              <li>
                Move database credentials into environment variables instead
                of keeping them in application configuration.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Access & Identity
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Authentication &amp; Authorization<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <article className="border border-border p-6">
            <h3 className="font-medium">Session-based Authentication</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              PHP starts a session when needed. After successful verification,
              <code className="font-mono text-xs"> login_user()</code> stores
              the user&apos;s ID, name, email, role, status and profile image in
              the session to maintain authenticated state across requests.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Password Handling</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Registration hashes passwords with PHP&apos;s{" "}
              <code className="font-mono text-xs">password_hash()</code>;
              login checks them with{" "}
              <code className="font-mono text-xs">password_verify()</code>.
              Inactive accounts are rejected before login.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Role-based Authorization</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The <code className="font-mono text-xs">require_role()</code>{" "}
              helper first requires a login, then strictly compares the
              session role with the permitted role or roles. Users without an
              allowed role are redirected to the login page.
            </p>
          </article>

          <article className="border border-border p-6">
            <h3 className="font-medium">Separate User Portals</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Student, lecturer and administrator dashboards provide
              role-specific experiences. Each portal entry point requires
              the matching role before showing its content.
            </p>
          </article>
        </div>

        <p className="mt-6 border-l-2 border-primary/40 pl-4 text-sm leading-7 text-muted-foreground">
          Authentication verifies the user&apos;s identity; authorization
          determines which portal and functionality they can access.
        </p>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            System Design
          </p>

          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Application Architecture<span className="text-primary">.</span>
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            UniHub follows a server-rendered architecture in which
            browser requests are processed by PHP before interacting
            with the MySQL database.
          </p>
        </div>

        <div className="mt-12 mx-auto max-w-2xl">
          <div className="border border-border p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Layer 01 / Presentation
            </p>
            <h3 className="mt-3 text-xl font-medium">
              Browser Interface
            </h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              HTML · CSS · Bootstrap 5 · JavaScript
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Student, Lecturer and Administrator interfaces
            </p>
          </div>

          <div className="py-4 text-center text-muted-foreground">
            ↓ <span className="ml-2 text-xs">HTTP requests</span>
          </div>

          <div className="border border-primary/40 bg-primary/[0.03] p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Layer 02 / Application
            </p>
            <h3 className="mt-3 text-xl font-medium">PHP Application</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Authentication · Session management · Role checks ·
              Application logic
            </p>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center">
              {["Student", "Lecturer", "Admin"].map((role) => (
                <div
                  key={role}
                  className="border border-border px-2 py-3 text-xs font-medium"
                >
                  {role}
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Database connectivity through PDO
            </p>
          </div>

          <div className="py-4 text-center text-muted-foreground">
            ↓ <span className="ml-2 text-xs">SQL queries via PDO</span>
          </div>

          <div className="border border-border p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Layer 03 / Data
            </p>
            <h3 className="mt-3 text-xl font-medium">MySQL Database</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Users · Courses · Enrolments · Assignments · Quizzes ·
              Attendance · Grades
            </p>
          </div>

          <p className="mt-6 text-center text-xs leading-6 text-muted-foreground">
            Responses travel back through the PHP application to the browser.
          </p>
        </div>
      </section>

      <section className="mt-20 border-t border-border pt-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Data Management
          </p>

          <h2 className="mt-3 text-3xl font-medium tracking-tight">
            Database Design<span className="text-primary">.</span>
          </h2>

          <p className="mt-4 leading-7 text-muted-foreground">
            UniHub uses a relational MySQL database to organise
            academic information and maintain relationships between
            users, courses, learning activities and assessments.
          </p>
        </div>

        <div className="mt-10 border-y border-border py-8">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Database Overview
          </p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-5xl font-medium tracking-tight">23</span>
            <span className="text-sm text-muted-foreground">
              relational tables identified in the SQL schema
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          <div>
            <h3 className="font-medium">01 / Users & Academic Structure</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>users</li>
              <li>departments</li>
              <li>programs</li>
              <li>students</li>
              <li>student_profiles</li>
              <li>lecturers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">02 / Courses & Enrolment</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>courses</li>
              <li>course_lecturers</li>
              <li>enrollments</li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">03 / Learning Resources</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>learning_modules</li>
              <li>learning_resources</li>
              <li>learning_progress</li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">04 / Assessments</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>assignments</li>
              <li>submissions</li>
              <li>quizzes</li>
              <li>quiz_questions</li>
              <li>quiz_options</li>
              <li>quiz_attempts</li>
              <li>quiz_answers</li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">05 / Academic Tracking</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>class_sessions</li>
              <li>attendance</li>
              <li>grades</li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium">06 / Communication</h3>
            <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
              <li>announcements</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-8">
          <h3 className="text-xl font-medium">
            Key Relationships
          </h3>

          <div className="mt-6 space-y-5">
            <div>
              <p className="font-medium text-sm">Students & Courses</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                Enrolments connect students to courses, while
                course_lecturers connects courses to their lecturers.
              </p>
            </div>

            <div>
              <p className="font-medium text-sm">Courses & Learning Materials</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                Learning modules and resources organise educational
                content associated with courses.
              </p>
            </div>

            <div>
              <p className="font-medium text-sm">Assignments & Submissions</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                Assignments are associated with student submissions
                and their assessment.
              </p>
            </div>

            <div>
              <p className="font-medium text-sm">Quizzes & Attempts</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                Quizzes contain questions and options, while attempts
                and answers record student assessment activity.
              </p>
            </div>

            <div>
              <p className="font-medium text-sm">Attendance & Academic Records</p>
              <p className="mt-1 text-sm leading-7 text-muted-foreground">
                Class sessions, attendance records and grades support
                academic tracking.
              </p>
            </div>
          </div>
        </div>
      </section>
      <UniHubRelationshipMap />
      <UniHubERD />

      <section className="mt-16 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Category
          </p>
          <p className="mt-3 font-medium">Web Application</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Backend
          </p>
          <p className="mt-3 font-medium">PHP</p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Database
          </p>
          <p className="mt-3 font-medium">MySQL</p>
        </div>
      </section>
    </main>
  );
}

function ProjectLoading() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <div className="h-10 w-64 animate-pulse rounded bg-muted" />
      <div className="mt-4 h-5 w-96 max-w-full animate-pulse rounded bg-muted" />
    </main>
  );
}
