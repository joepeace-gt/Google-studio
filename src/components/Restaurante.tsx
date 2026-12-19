import React from 'react';
import { MENU, q } from '../data';
import { SectionTitle } from './ui';

function Lista({ titulo, items }: { titulo: string; items: { nombre: string; precio: number }[] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
      <h3 className="text-2xl mb-4">{titulo}</h3>
      <ul className="divide-y divide-bosque/10">
        {items.map((i) => (
          <li key={i.nombre} className="flex justify-between gap-4 py-2.5">
            <span>{i.nombre}</span>
            <span className="font-semibold text-aventura">{q(i.precio)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Restaurante() {
  return (
    <section id="restaurante" className="py-20 bg-white">
      <SectionTitle kicker="Zona de comidas" title="Restaurante del Ecoparque">
        Come en el parque, o trae tus alimentos con un recargo de Q15 por persona.
      </SectionTitle>
      <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6">
        <Lista titulo="Platos principales" items={MENU.platos} />
        <Lista titulo="Bebidas y complementos" items={MENU.bebidas} />
      </div>
    </section>
  );
}
