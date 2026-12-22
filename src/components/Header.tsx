import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { whatsappUrl } from '../data';

const LINKS = [
  { href: '#atracciones', label: 'Atracciones' },
  { href: '#tarifas', label: 'Tarifas' },
  { href: '#cotizador', label: 'Cotizar' },
  { href: '#hospedaje', label: 'Hospedaje' },
  { href: '#restaurante', label: 'Restaurante' },
  { href: '#reservar', label: 'Reservar' },
  { href: '#visitanos', label: 'Cómo llegar' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="seguro fixed inset-x-0 top-0 z-50 bg-bosque text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="min-w-0 py-3 font-display text-[min(1.5rem,6vw)] leading-none">
          Valle <span className="text-aventura">Escondido</span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-1 xl:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-sm hover:bg-white/10">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={whatsappUrl('Hola, quisiera información del Ecoparque Valle Escondido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="press hidden min-h-11 items-center gap-2 rounded-full bg-aventura px-5 text-sm font-semibold text-bosque hover:bg-[#ffa03c] sm:inline-flex"
          >
            <MessageCircle aria-hidden className="size-4" />
            WhatsApp
          </a>
          <button
            className="press grid size-11 place-items-center rounded-full hover:bg-white/10 xl:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-movil" aria-label="Principal" className="border-t border-white/10 bg-bosque px-2 pb-3 xl:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-xl px-3 text-lg hover:bg-white/10"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
