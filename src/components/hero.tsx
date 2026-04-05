export function Hero() {
  return (
    <section className="hero-gradient relative flex min-h-screen items-center justify-center px-6 pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="animate-fade-in-up mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
          Software Engineer
        </p>
        <h1 className="animate-fade-in-up animation-delay-100 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
            Md. Osman Goni
          </span>
        </h1>
        <p className="animate-fade-in-up animation-delay-200 mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          I build intelligent software — from computer vision systems that
          process millions of images to full-stack applications that serve
          thousands of users. 3+ years shipping production AI and web solutions.
        </p>
        <div className="animate-fade-in-up animation-delay-300 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-sm font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/25"
          >
            Get in Touch
          </a>
          <a
            href="#experience"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-sm font-semibold text-foreground transition-colors hover:bg-card"
          >
            View My Work
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in-up animation-delay-400 mt-16">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-2 text-muted transition-colors hover:text-foreground"
            aria-label="Scroll to about"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <svg
              className="h-5 w-5 animate-bounce"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
