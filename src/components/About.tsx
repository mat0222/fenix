export function About() {
  return (
    <section id="nosotros" className="bg-navy py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-3 -top-3 h-full w-full border border-cyan/40" />
          <img
            src="/images/about-dj.jpg"
            alt="DJ en el escenario principal de Fénix, con láseres y pantallas LED"
            className="relative z-10 h-[420px] w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orchid">Acerca de</p>
          <h2 className="mt-3 font-display text-4xl uppercase tracking-wide text-white md:text-5xl">
            La noche más grande del desierto
          </h2>
          <p className="mt-6 text-base leading-8 text-white/75">
            Alrededor de 50 DJs top (incluyendo superestrellas como Tiesto, Hardwell, Dimitri Vegas & Like Mike,
            Armin van Buuren y muchos más) tocan en cinco escenarios increíbles, indoor y outdoor. Nuestra fiesta
            es conocida por un diseño de escenario impactante y una producción visual brutal. Vení a verlo.
          </p>
        </div>
      </div>
    </section>
  )
}
