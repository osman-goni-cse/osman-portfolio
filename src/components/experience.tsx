const experiences = [
  {
    title: "CCMS — Container Recognition System",
    tech: "PyTorch, Python, FastAPI",
    points: [
      "Engineered and deployed computer vision models for automated container recognition, achieving 97% accuracy in extracting key attributes (number, size, type, tare weight) from container images.",
      "Designed and implemented a scalable ML pipeline covering dataset collection, annotation, preprocessing, and training of CNN-based OCR/object detection models, reducing model training time by 50% and supporting 1M+ image samples.",
      "Developed an AI-driven damage detection system that enabled instant container condition assessment, reducing manual inspection errors by 35% and cutting processing time from 10 minutes to <30 seconds.",
      "Integrated and optimized AI models within the CCMS mobile application, empowering 200+ surveyors with real-time container recognition and boosting operational efficiency by 40%.",
    ],
  },
  {
    title: "Face Recognition System",
    tech: "TensorFlow, Python, Django, MySQL",
    points: [
      "Architected a deep learning model for real-time face recognition to streamline employee attendance tracking.",
      "Attained over 98% accuracy in identifying employees under various lighting and environmental conditions.",
      "Integrated the system with existing attendance management software, resulting in a 30% reduction in manual attendance processing time.",
      "Utilized techniques such as data augmentation, transfer learning, and hyperparameter tuning to improve model robustness and accuracy.",
    ],
  },
  {
    title: "IPEMIS — Education Management System",
    tech: "Java, Spring Boot, Oracle, Thymeleaf",
    points: [
      "Achieved a milestone where 99.50% of the country's schools successfully submitted their annual census data through the system.",
      "Engineered and fine-tuned a reporting module enabling users to generate crucial reports with customized criteria, boosting data accessibility by 40% and enhancing decision-making speed by 35%.",
      "Developed real-time data visualization dashboards using Metabase, improving data-driven decision-making efficiency by 25% within 3 months.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">
          Experience
        </h2>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Where I&apos;ve worked
        </h3>
        <div className="mt-4 flex items-baseline gap-3">
          <p className="text-lg font-semibold text-foreground">
            Assistant Software Engineer
          </p>
          <span className="text-muted">at</span>
          <p className="text-lg text-foreground">
            Dynamic Solution Innovators Ltd.
          </p>
        </div>
        <p className="mt-1 text-sm text-muted">
          Feb 2023 – Present &middot; Dhaka, Bangladesh
        </p>

        <div className="mt-10 space-y-10">
          {experiences.map((exp, i) => (
            <div key={i} className="relative pl-8 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent">
              <div className="absolute left-0 top-1 -translate-x-1/2">
                <div className="h-3 w-3 rounded-full border-2 border-accent bg-background" />
              </div>
              <h4 className="text-xl font-semibold text-foreground">
                {exp.title}
              </h4>
              <p className="mt-1 text-sm font-medium text-accent">
                {exp.tech}
              </p>
              <ul className="mt-4 space-y-3">
                {exp.points.map((point, j) => (
                  <li key={j} className="flex gap-3 text-muted leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50" />
                    <span>{point}</span>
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
