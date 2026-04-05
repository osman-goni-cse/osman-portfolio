const projects = [
  {
    title: "JUST Career Portal",
    tech: "Python, Django, JavaScript, MySQL",
    description:
      "A university career portal efficiently managing 700+ positions across 30 departments with integrated job posting management, applicant tracking, and customizable workflow approvals.",
    highlights: [
      "700+ positions across 30 departments",
      "Integrated applicant tracking system",
      "Customizable workflow approvals & access controls",
    ],
  },
];

export function Projects() {
  return (
    <section id="projects" className="bg-section-alt px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Projects
        </h2>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Things I&apos;ve built
        </h3>

        <div className="mt-10 grid gap-6 md:grid-cols-1">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xl font-semibold text-foreground">
                    {project.title}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {project.tech}
                  </p>
                </div>
                <div className="rounded-lg bg-accent/10 p-2.5">
                  <svg
                    className="h-5 w-5 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                  </svg>
                </div>
              </div>
              <p className="mt-4 text-muted leading-relaxed">
                {project.description}
              </p>
              <ul className="mt-4 space-y-2">
                {project.highlights.map((h, j) => (
                  <li
                    key={j}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
