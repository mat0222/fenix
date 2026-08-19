import { useState } from 'react'
import { navLinks } from '../data'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/fenix-logo.png"
            alt="Logo de Fénix"
            className="h-10 w-10 rounded-lg object-cover ring-1 ring-cyan/40"
          />
          <span className="font-display text-2xl tracking-[0.28em] text-white">FÉNIX</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80 transition hover:text-cyan"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#tickets"
            className="bg-cyan px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-navy transition hover:bg-white"
          >
            Tickets
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-white lg:hidden"
          aria-label="Abrir menú"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex flex-col gap-1.5">
            <span className={`h-0.5 w-6 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-6 bg-white transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-6 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy px-5 py-4 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-semibold uppercase tracking-[0.16em] text-white/80"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#tickets"
            className="mt-3 inline-block bg-cyan px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-navy"
            onClick={() => setOpen(false)}
          >
            Tickets
          </a>
        </nav>
      )}
    </header>
  )
}
