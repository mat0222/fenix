import { sponsors } from '../data'

export function Sponsors() {
  return (
    <section className="border-y border-white/10 bg-navy py-16">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <h2 className="font-display text-3xl uppercase tracking-wide">Sponsors</h2>
        <p className="mt-3 text-sm text-white/60">Agradecemos a todos los sponsors que apoyan el evento.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          {sponsors.map((sponsor) => (
            <figure
              key={sponsor.name}
              className="flex w-36 flex-col items-center gap-3 transition hover:opacity-100 sm:w-40"
            >
              <img
                src={sponsor.image}
                alt={`Logo de ${sponsor.name}`}
                className="h-24 w-24 rounded-xl object-cover ring-1 ring-white/10 transition hover:ring-cyan/50"
                loading="lazy"
              />
              <figcaption className="font-display text-sm tracking-[0.22em] text-white/50">
                {sponsor.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
