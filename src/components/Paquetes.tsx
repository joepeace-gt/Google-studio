import React from 'react';
import { Check } from 'lucide-react';
import { PAQUETES } from '../data';
import { Button, SectionTitle } from './ui';

export default function Paquetes() {
  return (
    <section id="paquetes" className="bg-white py-20 md:py-24">
      <SectionTitle title="Paquetes y servicios">
        Celebra, reúne a tu equipo o quédate a dormir. Te armamos la cotización en el momento.
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-5 sm:px-8 md:grid-cols-3">
        {PAQUETES.map((p) => (
          <article key={p.id} className="flex flex-col rounded-2xl bg-crema p-6 md:p-8">
            <h3 className="text-2xl text-bosque md:text-3xl">{p.titulo}</h3>
            <p className="mt-3 text-lg text-suave">{p.texto}</p>
            <ul className="mt-5 flex-1 space-y-3">
              {p.puntos.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-bosque-claro" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Button href={p.href} variant="dark" className="mt-6 w-full">
              {p.cta}
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
