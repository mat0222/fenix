import { useState, type FormEvent } from 'react'

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <section id="contacto" className="bg-purple py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan">Contacto</p>
          <h2 className="mt-3 font-display text-4xl uppercase tracking-wide md:text-5xl">Get in touch</h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/75">
            ¡Preparate para la fiesta! Si tenés preguntas, querés pre-ordenar tickets para la Nevada Summer Night
            Party o hablar de una colaboración, escribinos o llamanos.
          </p>

          <div className="mt-10 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-orchid">Dirección</h3>
              <p className="mt-2 text-white/80">Black Rock Desert, Nevada, USA</p>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-orchid">Contactos</h3>
              <p className="mt-2 text-white/80">+1 (234) 567 89 00</p>
              <p className="text-white/80">hola@fenix.party</p>
            </div>
          </div>

          <img
            src="/images/contact-desert.jpg"
            alt="Black Rock Desert de noche, con el festival iluminado en el horizonte"
            className="mt-10 h-56 w-full object-cover"
            loading="lazy"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 bg-navy p-8">
          <input
            required
            name="name"
            placeholder="Nombre"
            className="w-full border border-white/10 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-cyan"
          />
          <input
            required
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border border-white/10 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-cyan"
          />
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Mensaje"
            className="w-full resize-none border border-white/10 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-cyan"
          />
          <button
            type="submit"
            className="w-full bg-cyan py-3 text-sm font-bold uppercase tracking-[0.18em] text-navy transition hover:bg-white"
          >
            Enviar
          </button>
          {sent && (
            <p className="text-center text-sm text-cyan">Mensaje enviado. Te escribimos pronto.</p>
          )}
        </form>
      </div>
    </section>
  )
}
