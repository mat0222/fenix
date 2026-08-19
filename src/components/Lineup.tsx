import { useState } from 'react'
import { artists } from '../data'

export function Lineup() {
  const [index, setIndex] = useState(0)
  const artist = artists[index]

  return (
    <section id="lineup" className="bg-purple py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan">Line-up</p>
        <h2 className="mt-3 font-display text-4xl uppercase tracking-wide md:text-5xl">
          Los nombres de la noche
        </h2>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative">
            <img
              src={artist.image}
              alt={`${artist.name} en el escenario`}
              className="h-[480px] w-full object-cover object-top"
            />
            <span className="absolute left-4 top-4 bg-cyan px-3 py-1 font-display text-xl text-navy">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div>
            <p className="text-lg italic text-white/80">“{artist.quote}”</p>
            <h3 className="mt-6 font-display text-5xl uppercase tracking-wide text-white">{artist.name}</h3>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-orchid">
              {artist.date} · {artist.stage}
            </p>
            <p className="mt-6 text-base leading-8 text-white/70">{artist.bio}</p>

            <div className="mt-10 flex gap-3">
              {artists.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-11 w-11 font-display text-lg transition ${
                    i === index ? 'bg-cyan text-navy' : 'border border-white/20 text-white hover:border-cyan'
                  }`}
                  aria-label={`Ver artista ${i + 1}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
