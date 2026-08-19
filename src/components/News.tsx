import { news } from '../data'

export function News() {
  return (
    <section id="novedades" className="bg-navy py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orchid">Novedades</p>
        <h2 className="mt-3 font-display text-4xl uppercase tracking-wide md:text-5xl">Últimas noticias</h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {news.map((item) => (
            <article key={item.title} className="group overflow-hidden bg-purple">
              <img
                src={item.image}
                alt={item.alt}
                className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">{item.tag}</p>
                <h3 className="mt-2 font-display text-xl uppercase leading-snug tracking-wide">{item.title}</h3>
                <a href="#contacto" className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-orchid">
                  Leer más →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
