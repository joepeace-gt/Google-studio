import React from 'react';
import { Mountain, ArrowUpRight, Compass } from 'lucide-react';

interface FooterProps {
  onOpenBookings: () => void;
}

export default function Footer({ onOpenBookings }: FooterProps) {
  
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#181510] text-white pt-24 pb-12 px-6 rounded-t-[3rem] mt-16 relative overflow-hidden">
      {/* Decorative Tree Silhouette Bottom Left */}
      <div className="absolute -bottom-10 -left-10 text-white/5 pointer-events-none select-none text-[15rem]">
        🌳
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 relative z-10">
        
        {/* Left Col Brand info */}
        <div className="max-w-sm space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-xl text-neutral-900 shadow-md">
              🌲
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white">Valle Escondido</h2>
          </div>

          <p className="text-neutral-400 text-sm leading-relaxed">
            The ultimate destination for those seeking a perfect blend of adrenaline and serenity. Disconnect to reconnect in the heart of mountains.
          </p>

          {/* Social circular links */}
          <div className="flex gap-3">
            {['IG', 'FB', 'YT', 'TW'].map((social) => (
              <a 
                key={social}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-neutral-900 hover:-translate-y-1 transition-all text-xs font-bold font-mono tracking-wider"
              >
                {social}
              </a>
            ))}
          </div>
        </div>

        {/* Right Col Links Grid */}
        <div className="flex gap-16 flex-wrap">
          
          <div className="space-y-4">
            <h4 className="font-extrabold text-base tracking-wide text-white uppercase text-amber-500">Parque</h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <button onClick={() => scrollTo('attractions')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Atracciones
                </button>
              </li>
              <li>
                <button onClick={onOpenBookings} className="hover:text-white transition-colors cursor-pointer text-left">
                  Reservar Entradas
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('spotlight')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Mapa del Parque
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('directions-section')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Horarios y Cómo Llegar
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-extrabold text-base tracking-wide text-white uppercase text-amber-500">Legal y Soporte</h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors block text-left">Acerca de Nosotros</a></li>
              <li><a href="#" className="hover:text-white transition-colors block text-left">Políticas de Privacidad</a></li>
              <li><a href="#" className="hover:text-white transition-colors block text-left">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors block text-left">Soporte Técnico</a></li>
            </ul>
          </div>

        </div>

      </div>

      {/* Footer copyright and footnotes */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-500 text-xs">
        <p>© 2026 Valle Escondido. Todos los derechos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
          <a href="#" className="hover:text-white transition-colors flex items-center gap-0.5">
            Volver Arriba <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
