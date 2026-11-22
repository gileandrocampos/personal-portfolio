import { education } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

export function EducationSection() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <SectionHeading
        index="04"
        label="Formação"
        title="Cursos e faculdade"
      />

      <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {education.map((item, i) => (
          <li key={i} className="flex flex-col bg-background p-6 md:p-8">
            <span className="font-mono text-xs text-muted-foreground">
              {item.period}
            </span>
            <h3 className="mt-3 text-lg font-medium text-foreground">
              {item.title}
            </h3>
            <span className="mt-1 text-sm text-muted-foreground">
              {item.place}
            </span>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
