import { tickets } from '../data'

export function Tickets() {
  return (
    <section id="tickets" className="bg-navy py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-orchid">Tickets</p>
        <h2 className="mt-3 text-center font-display text-4xl uppercase tracking-wide md:text-5xl">
          Elegí tu experiencia
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tickets.map((ticket) => (
            <article
              key={ticket.name}
              className={`flex flex-col overflow-hidden border ${
                ticket.featured
                  ? 'border-cyan bg-purple shadow-[0_0_40px_rgba(3,193,207,0.18)]'
                  : 'border-white/10 bg-navy'
              }`}
            >
              <img
                src={ticket.image}
                alt={ticket.alt}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-8">
                <h3 className="font-display text-3xl uppercase tracking-wide">{ticket.name}</h3>
                <p className="mt-2 font-display text-5xl text-cyan">{ticket.price}</p>
                <p className="mt-6 flex-1 text-sm leading-7 text-white/70">{ticket.text}</p>
                <a
                  href="#contacto"
                  className={`mt-8 inline-block px-6 py-3 text-center text-xs font-bold uppercase tracking-[0.18em] transition ${
                    ticket.featured
                      ? 'bg-cyan text-navy hover:bg-white'
                      : 'border border-orchid text-orchid hover:bg-orchid hover:text-white'
                  }`}
                >
                  Reservar
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
