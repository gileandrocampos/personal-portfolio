export function SectionHeading({
  index,
  label,
  title,
}: {
  index: string
  label: string
  title: string
}) {
  return (
    <div className="mb-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-baseline sm:justify-between">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs text-muted-foreground">{index}</span>
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      </div>
      <h2 className="max-w-xl text-balance text-3xl font-medium tracking-tight text-foreground sm:text-right md:text-4xl">
        {title}
      </h2>
    </div>
  )
}
