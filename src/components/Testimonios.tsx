import React from 'react';
import { TESTIMONIOS } from '../data';
import { SectionTitle } from './ui';

/** No se muestra nada hasta que haya testimonios reales en data.ts. */
export default function Testimonios() {
  if (TESTIMONIOS.length === 0) return null;
  return (
    <section id="testimonios" className="bg-bosque py-20 text-white md:py-24">
      <SectionTitle title="Lo que dicen nuestros visitantes" dark />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-3">
        {TESTIMONIOS.map((t) => (
          <figure key={t.nombre + t.texto} className="rounded-2xl bg-white/10 p-6 md:p-8">
            <blockquote className="text-lg">“{t.texto}”</blockquote>
            <figcaption className="mt-4 font-semibold">
              {t.nombre}
              {t.origen && <span className="block font-normal text-white/80">{t.origen}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
