import { profile } from "@/lib/portfolio-data"

export function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-6 pt-28 pb-16"
    >
      {profile.available && (
        <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          Disponível para novos projetos
        </div>
      )}

      <p className="font-serif text-xl italic text-muted-foreground">
        Olá, eu sou {profile.name}
      </p>

      <h1 className="mt-3 text-balance text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
        Construo produtos web rápidos, acessíveis e bem desenhados.
      </h1>

      <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
        {profile.intro}
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Ver projetos
        </a>
        <a
          href="#contact"
          className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          Entrar em contato
        </a>
      </div>
    </section>
  )
}
