export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=2000&q=80"
        alt="Multitud en un festival de música de noche"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-purple/55 to-navy" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(3,193,207,0.28),transparent_42%),radial-gradient(circle_at_80%_70%,rgba(190,97,185,0.32),transparent_40%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pt-24 pb-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan">
          Nevada Summer Night Party
        </p>
        <h1 className="font-display text-6xl uppercase leading-[0.9] tracking-wide text-white drop-shadow-[0_0_28px_rgba(3,193,207,0.45)] sm:text-8xl lg:text-9xl">
          Welcome!
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
          Más de 65.000 personas de todo el mundo se juntan para festejar en pleno desierto de Nevada.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#tickets"
            className="bg-cyan px-8 py-3 text-sm font-bold uppercase tracking-[0.18em] text-navy transition hover:bg-white"
          >
            Conseguir tickets
          </a>
          <a
            href="#lineup"
            className="border border-white/40 px-8 py-3 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-orchid hover:text-orchid"
          >
            Ver line-up
          </a>
        </div>
      </div>
    </section>
  )
}
