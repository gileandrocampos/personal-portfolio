import { about } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <SectionHeading index="01" label="Sobre" title="Um pouco sobre mim" />

      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-5">
          {about.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="text-pretty text-lg leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          <h3 className="mb-5 text-xs uppercase tracking-widest text-muted-foreground">
            Tecnologias
          </h3>
          <ul className="flex flex-wrap gap-2">
            {about.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border px-3 py-1.5 text-sm text-foreground"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
