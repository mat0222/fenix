export function Footer() {
  return (
    <footer className="bg-navy py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs uppercase tracking-[0.16em] text-white/45 sm:flex-row">
        <span className="flex items-center gap-3">
          <img src="/fenix-logo.png" alt="" className="h-8 w-8 rounded-md object-cover" />
          <span className="font-display text-lg tracking-[0.28em] text-white/80">FÉNIX</span>
        </span>
        <p>© {new Date().getFullYear()} Fénix · All rights reserved</p>
      </div>
    </footer>
  )
}
