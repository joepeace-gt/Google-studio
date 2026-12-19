import React, { useState } from 'react';
import { INFO, whatsappUrl } from '../data';

const LINKS = [
  { href: '#experiencias', label: 'Atracciones' },
  { href: '#tarifas', label: 'Tarifas' },
  { href: '#hospedaje', label: 'Hospedaje' },
  { href: '#restaurante', label: 'Restaurante' },
  { href: '#ecofit', label: 'EcoFit' },
  { href: '#visitanos', label: 'Visítanos' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-bosque/95 backdrop-blur text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 h-16">
        <a href="#inicio" className="font-display text-2xl leading-none">
          Valle <span className="text-aventura">Escondido</span>
        </a>
        <nav className="hidden lg:flex items-center gap-6 text-sm">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-aventura transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl('Hola, quisiera información del Ecoparque Valle Escondido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex rounded-full bg-aventura px-5 py-2 text-sm font-semibold hover:bg-aventura-oscuro transition-colors"
          >
            WhatsApp {INFO.telefonoVisible}
          </a>
          <button
            className="lg:hidden p-2"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block w-6 h-0.5 bg-white mb-1.5" />
            <span className="block w-6 h-0.5 bg-white mb-1.5" />
            <span className="block w-6 h-0.5 bg-white" />
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden bg-bosque border-t border-white/10 px-4 py-3 flex flex-col gap-3">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
