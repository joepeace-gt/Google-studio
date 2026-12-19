import React, { useState } from 'react';
import { AVENTURA, INGRESOS } from '../data';
import { ProductCard, SectionTitle } from './ui';

const TABS = [
  { id: 'ingreso', label: '🎟️ Ingreso', items: INGRESOS },
  { id: 'aventura', label: '🏁 Aventura y deporte', items: AVENTURA },
] as const;

export default function Tarifas() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('ingreso');
  const actual = TABS.find((t) => t.id === tab)!;
  return (
    <section id="tarifas" className="py-20 bg-white">
      <SectionTitle kicker="Tarifario 2026" title="Elige tu pasaporte a la diversión">
        Precios en quetzales. Pago con tarjeta mediante enlace seguro, sin recargo.
      </SectionTitle>
      <div className="max-w-6xl mx-auto px-4">
        <div role="tablist" className="flex justify-center flex-wrap gap-2 mb-10">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-6 py-2.5 font-semibold transition-colors ${
                tab === t.id ? 'bg-bosque text-white' : 'bg-crema text-bosque hover:bg-bosque/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-3">
          {actual.items.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-bosque/75">
          🚫 No se permite el ingreso de bebidas de ningún tipo. Los alimentos propios tienen un recargo de Q15 por persona.
        </p>
      </div>
    </section>
  );
}
