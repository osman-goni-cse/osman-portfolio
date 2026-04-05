const awards = [
  { place: "1st Place", event: "JUST CSE Carnival 2022" },
  { place: "2nd Place", event: "Online Contest 2021" },
  { place: "3rd Place", event: "Intra University Contest 2020" },
];

const certificates = [
  "Neural Networks and Deep Learning",
  "Convolutional Neural Networks",
  "Custom Models with TensorFlow",
];

export function Education() {
  return (
    <section id="education" className="bg-section-alt px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Education
        </h2>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Academic background
        </h3>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Degree */}
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-accent/10 p-2.5">
                <svg
                  className="h-5 w-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                  />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">
                  B.Sc. in Computer Science & Engineering
                </h4>
                <p className="text-sm text-muted">
                  Jashore University of Science and Technology
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm text-muted">
              <span>Jan 2018 – Dec 2022</span>
              <span className="rounded-full bg-accent/10 px-3 py-0.5 font-semibold text-accent">
                CGPA: 3.52/4.00
              </span>
            </div>
            <div className="mt-4">
              <p className="text-sm font-medium text-foreground">
                Relevant Coursework
              </p>
              <p className="mt-1 text-sm text-muted leading-relaxed">
                Data Structures & Algorithms, OOP, Operating Systems, Computer
                Networks, Machine Learning, DBMS, Software Engineering
              </p>
            </div>
          </div>

          {/* Awards & Certificates */}
          <div className="space-y-6">
            {/* Awards */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h4 className="flex items-center gap-2 font-semibold text-foreground">
                <svg
                  className="h-5 w-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.003 6.003 0 01-5.54 0"
                  />
                </svg>
                Awards
              </h4>
              <ul className="mt-4 space-y-3">
                {awards.map((a, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold text-accent">
                      {a.place}
                    </span>
                    <span className="text-muted">{a.event}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certificates */}
            <div className="rounded-2xl border border-border bg-card p-8">
              <h4 className="flex items-center gap-2 font-semibold text-foreground">
                <svg
                  className="h-5 w-5 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
                  />
                </svg>
                Certificates
              </h4>
              <ul className="mt-4 space-y-2">
                {certificates.map((cert, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
