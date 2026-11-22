import { profile } from "@/lib/portfolio-data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <a
          href="#home"
          className="font-serif text-xl tracking-tight text-foreground"
        >
          Campos<span className="text-muted-foreground">.</span>
        </a>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Feito com cuidado em{" "}
          {profile.location}.
        </p>
      </div>
    </footer>
  )
}
