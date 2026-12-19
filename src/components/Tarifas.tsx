import React, { useState } from 'react';
import { Ban } from 'lucide-react';
import { AVENTURA, INGRESOS } from '../data';
import { ProductCard, SectionTitle } from './ui';

const GRUPOS = [
  { id: 'ingreso', label: 'Ingreso', items: INGRESOS },
  { id: 'aventura', label: 'Aventura y deporte', items: AVENTURA },
] as const;

export default function Tarifas() {
  const [grupo, setGrupo] = useState<(typeof GRUPOS)[number]['id']>('ingreso');
  const actual = GRUPOS.find((g) => g.id === grupo)!;
  return (
    <section id="tarifas" className="bg-white py-20">
      <SectionTitle title="Tarifas 2026">
        Precios en quetzales. Pago con tarjeta sin recargo; si el producto aún no tiene pago en línea, el botón te lleva a WhatsApp.
      </SectionTitle>
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex flex-wrap gap-2">
          {GRUPOS.map((g) => (
            <button
              key={g.id}
              aria-pressed={grupo === g.id}
              onClick={() => setGrupo(g.id)}
              className={`press min-h-12 rounded-full px-6 font-semibold ${
                grupo === g.id ? 'bg-bosque text-white' : 'bg-crema text-bosque hover:bg-bosque/10'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {actual.items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-8 flex items-start gap-2 text-suave">
          <Ban aria-hidden className="mt-1 size-4 shrink-0" />
          No se permite el ingreso de bebidas de ningún tipo. Los alimentos propios tienen un recargo de Q15 por persona.
        </p>
      </div>
    </section>
  );
}
