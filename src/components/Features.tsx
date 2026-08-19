import { extraFeatures, features } from '../data'

export function Features() {
  return (
    <section id="experiencia" className="bg-purple py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan">Experiencia</p>
        <h2 className="mt-3 font-display text-4xl uppercase tracking-wide md:text-5xl">
          Lo que hace única a la fiesta
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="overflow-hidden bg-navy">
              <img
                src={feature.image}
                alt={feature.alt}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <h3 className="font-display text-2xl uppercase tracking-wide text-cyan">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{feature.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {extraFeatures.map((feature) => (
            <article key={feature.title} className="grid overflow-hidden bg-navy sm:grid-cols-2">
              <img
                src={feature.image}
                alt={feature.alt}
                className="h-56 w-full object-cover sm:h-full"
                loading="lazy"
              />
              <div className="flex flex-col justify-center p-8">
                <h3 className="font-display text-3xl uppercase tracking-wide text-white">{feature.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/70">{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
