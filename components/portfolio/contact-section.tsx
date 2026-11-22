import { profile, socials } from "@/lib/portfolio-data"

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-20 md:py-28">
      <div className="border-t border-border pt-6">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-muted-foreground">05</span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">
            Contato
          </span>
        </div>

        <h2 className="mt-10 max-w-3xl text-balance text-4xl font-medium leading-tight tracking-tight text-foreground md:text-5xl">
          Vamos construir algo juntos?
        </h2>

        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Se você quer tirar uma ideia do papel ou só trocar uma sobre
          tecnologia, ficarei feliz em conversar.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          {profile.email}
        </a>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col bg-background p-6 transition-colors hover:bg-secondary"
              >
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  {social.label}
                </span>
                <span className="mt-2 flex items-center gap-1 text-foreground">
                  {social.handle}
                  <span
                    aria-hidden="true"
                    className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
