export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section
      className="relative overflow-hidden px-6 pb-24 pt-24"
      style={{ background: "linear-gradient(135deg, #f0fdf4, #ecfeff, #f0f9ff)" }}
    >
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-white/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-white/5 blur-[100px]" />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 className="mb-6 text-4xl font-light leading-tight tracking-tight text-marketing-foreground md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto max-w-2xl text-xl font-light leading-relaxed text-marketing-muted">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
