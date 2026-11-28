import Image from "next/image"
import { projects } from "@/lib/portfolio-data"
import { SectionHeading } from "./section-heading"

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <SectionHeading
        index="03"
        label="Projetos"
        title="Trabalhos selecionados"
      />

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col"
          >
            <div className="overflow-hidden rounded-xl border border-border bg-secondary">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={`Prévia do projeto ${project.title}`}
                width={720}
                height={480}
                className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="eager"
              />
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
              <h3 className="text-lg font-medium text-foreground">
                {project.title}
              </h3>
              <span
                aria-hidden="true"
                className="mt-1 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </div>

            <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </section>
  )
}
