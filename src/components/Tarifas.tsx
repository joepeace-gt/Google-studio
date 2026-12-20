import React, { useState } from 'react';
import { Ban } from 'lucide-react';
import { AVENTURA, HAY_PAGO_EN_LINEA, INGRESOS } from '../data';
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
        {HAY_PAGO_EN_LINEA
          ? 'Precios en quetzales. Pago con tarjeta sin recargo; si un producto aún no tiene pago en línea, el botón te lleva a WhatsApp.'
          : 'Precios en quetzales. Haz tu pedido por WhatsApp; el pago con tarjeta estará disponible pronto.'}
      </SectionTitle>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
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
        <div className={`grid grid-cols-1 gap-5 ${actual.items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
          {actual.items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        {grupo === 'ingreso' && (
          <p className="mt-8 flex items-start gap-2 text-suave">
            <Ban aria-hidden className="mt-1 size-4 shrink-0" />
            No se permite el ingreso de bebidas de ningún tipo. Los alimentos propios tienen un recargo de Q15 por persona.
          </p>
        )}
      </div>
    </section>
  );
}
