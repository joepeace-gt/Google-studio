import React from 'react';
import { Dumbbell, PartyPopper, Trees, Waves } from 'lucide-react';
import { ADEMAS, EXPERIENCIAS } from '../data';
import { SectionTitle } from './ui';

const ICONOS: Record<string, React.ReactNode> = {
  inflables: <PartyPopper aria-hidden className="size-6" />,
  verdes: <Trees aria-hidden className="size-6" />,
  aqua: <Waves aria-hidden className="size-6" />,
  ecofit: <Dumbbell aria-hidden className="size-6" />,
};

// Go karts es lo más distintivo del parque: ocupa dos filas. Piscinas es ancha.
const LAYOUT: Record<string, string> = {
  karts: 'lg:col-span-6 lg:row-span-2 min-h-[22rem] lg:min-h-0',
  piscinas: 'lg:col-span-6 min-h-[16rem]',
  gotcha: 'lg:col-span-3 min-h-[16rem]',
  lanchitas: 'lg:col-span-3 min-h-[16rem]',
};

export default function Experiencias() {
  return (
    <section id="atracciones" className="bg-crema py-20">
      <SectionTitle title="Atracciones">Agua, velocidad y juegos de equipo en el mismo parque.</SectionTitle>
      <div className="on-dark mx-auto grid max-w-6xl grid-cols-1 gap-4 px-5 sm:px-8 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[18rem_18rem]">
        {EXPERIENCIAS.map((e) => (
          <article
            key={e.id}
            className={`zoom relative isolate overflow-hidden rounded-2xl bg-bosque text-white ${LAYOUT[e.id] ?? ''} ${
              e.id === 'karts' ? 'sm:col-span-2' : ''
            }`}
          >
            <img
              {...e.imagen}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-10 size-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-bosque via-bosque/80 to-bosque/10" />
            <div className="flex h-full flex-col justify-end p-6">
              <h3 className="text-3xl">{e.titulo}</h3>
              <p className="mt-1 max-w-sm text-white/95">{e.texto}</p>
              <p className="nums mt-3 text-sm font-semibold text-aventura">{e.precio}</p>
            </div>
          </article>
        ))}
      </div>

      <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-x-8 gap-y-6 px-5 sm:px-8 sm:grid-cols-2 lg:grid-cols-4">
        {ADEMAS.map((a) => (
          <li key={a.id} className="flex gap-4">
            <span className="mt-1 shrink-0 text-bosque-claro">{ICONOS[a.id]}</span>
            <div className="min-w-0 break-words">
              <h3 className="text-xl text-bosque">{a.titulo}</h3>
              <p className="mt-1 text-suave">{a.texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
