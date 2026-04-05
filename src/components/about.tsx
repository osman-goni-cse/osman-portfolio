export function About() {
  return (
    <section id="about" className="bg-section-alt px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          About Me
        </h2>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Turning ideas into impactful software
        </h3>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              I&apos;m a Software Engineer at Dynamic Solution Innovators Ltd.
              with a passion for building intelligent, high-performance
              applications. My work spans across AI/ML, computer vision, and
              full-stack development.
            </p>
            <p>
              I&apos;ve engineered computer vision models achieving 97% accuracy
              for automated container recognition, built ML pipelines handling
              1M+ images, and developed enterprise systems used by thousands
              across the country.
            </p>
          </div>
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              With a B.Sc. in Computer Science from Jashore University of
              Science and Technology (CGPA 3.52/4.00), I bring strong
              theoretical foundations alongside practical engineering skills.
            </p>
            <p>
              Beyond work, I&apos;ve solved 1100+ algorithmic problems on
              various online judges and won multiple programming contest awards,
              reflecting my analytical thinking and problem-solving abilities.
            </p>
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: "3+", label: "Years Experience" },
            { value: "97%", label: "Model Accuracy" },
            { value: "1M+", label: "Images Processed" },
            { value: "1100+", label: "Problems Solved" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border bg-card p-6 text-center"
            >
              <p className="text-3xl font-bold text-accent">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
