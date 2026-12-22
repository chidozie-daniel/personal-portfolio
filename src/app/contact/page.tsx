import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <section
      aria-labelledby="contact-title"
      className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Get in touch
        </p>
        <h1
          id="contact-title"
          className="mt-5 text-5xl font-medium leading-tight tracking-tight sm:text-7xl"
        >
          Let&apos;s connect<span className="text-primary">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          I&apos;m open to conversations about software engineering, projects,
          and opportunities. Feel free to reach out.
        </p>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 md:mt-20 md:grid-cols-3">
        <section aria-labelledby="contact-email" className="border-t border-border pt-5">
          <h2
            id="contact-email"
            className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
          >
            Email
          </h2>
          <a
            href="mailto:dchidozie06@hotmail.com"
            className="mt-3 inline-block break-all text-base font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            dchidozie06@hotmail.com
          </a>
        </section>

        <section aria-labelledby="contact-github" className="border-t border-border pt-5">
          <h2
            id="contact-github"
            className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
          >
            GitHub
          </h2>
          <a
            href="https://github.com/chidozie-daniel/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-base font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            github.com/chidozie-daniel
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>

        <section aria-labelledby="contact-linkedin" className="border-t border-border pt-5">
          <h2
            id="contact-linkedin"
            className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground"
          >
            LinkedIn
          </h2>
          <a
            href="https://www.linkedin.com/in/chidozie-daniel-252981331/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-base font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            linkedin.com/in/chidozie-daniel
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>
      </div>
    </section>
  );
}
