import { sponsors } from '../data'

export function Sponsors() {
  return (
    <section className="border-y border-white/10 bg-navy py-16">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <h2 className="font-display text-3xl uppercase tracking-wide">Sponsors</h2>
        <p className="mt-3 text-sm text-white/60">Agradecemos a todos los sponsors que apoyan el evento.</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {sponsors.map((sponsor) => (
            <span
              key={sponsor}
              className="font-display text-2xl tracking-[0.22em] text-white/35 transition hover:text-cyan"
            >
              {sponsor}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
