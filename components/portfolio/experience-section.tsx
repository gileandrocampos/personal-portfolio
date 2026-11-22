import { experiences } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <SectionHeading
        index="02"
        label="Experiência"
        title="Experiência profissional"
      />

      <ol>
        {experiences.map((exp, i) => (
          <li
            key={i}
            className="group grid gap-3 border-t border-border py-8 transition-colors first:border-t-0 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <span className="font-mono text-sm text-muted-foreground">
              {exp.period}
            </span>

            <div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="text-xl font-medium text-foreground">
                  {exp.role}
                </h3>
                <span className="text-muted-foreground">·</span>
                <span className="text-lg text-muted-foreground">
                  {exp.company}
                </span>
              </div>

              <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                {
                  exp.description.map((desc, i) => (
                    <span key={i}>{desc}<br/><br/></span>
                  ))
                } 
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
