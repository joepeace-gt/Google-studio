import React from 'react';
import { EXPERIENCIAS } from '../data';
import { SectionTitle } from './ui';

export default function Experiencias() {
  return (
    <section id="experiencias" className="py-20 bg-crema">
      <SectionTitle kicker="Vive la experiencia" title="Todo en un solo lugar">
        Naturaleza, adrenalina y descanso para toda la familia y los amigos.
      </SectionTitle>
      <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {EXPERIENCIAS.map((e) => (
          <article key={e.id} className="group relative h-80 rounded-2xl overflow-hidden bg-bosque shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
            <img
              src={e.imagen}
              alt={e.titulo}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/30 to-transparent" />
            <span className="absolute top-3 left-3 bg-laguna text-white text-xs font-semibold px-3 py-1 rounded-full">
              {e.etiqueta}
            </span>
            <div className="absolute bottom-0 p-5 text-white">
              <h3 className="text-2xl">{e.titulo}</h3>
              <p className="text-sm text-white/85 mt-1">{e.texto}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
