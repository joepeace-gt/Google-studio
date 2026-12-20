import React from 'react';
import { MENU, q } from '../data';
import { SectionTitle } from './ui';

function Lista({ titulo, items }: { titulo: string; items: { nombre: string; precio: number }[] }) {
  return (
    <div>
      <h3 className="mb-3 text-2xl">{titulo}</h3>
      <ul className="divide-y divide-bosque/15 border-y border-bosque/15">
        {items.map((i) => (
          <li key={i.nombre} className="flex justify-between gap-4 py-3">
            <span className="min-w-0 break-words">{i.nombre}</span>
            <span className="nums shrink-0 font-semibold text-aventura-texto">{q(i.precio)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Restaurante() {
  return (
    <section id="restaurante" className="bg-white py-20">
      <SectionTitle title="Restaurante">
        Come en el parque o trae tus alimentos con un recargo de Q15 por persona.
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 md:grid-cols-2">
        <Lista titulo="Platos principales" items={MENU.platos} />
        <Lista titulo="Bebidas y complementos" items={MENU.bebidas} />
      </div>
    </section>
  );
}
