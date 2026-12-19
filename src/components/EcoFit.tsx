import React from 'react';
import { GYM, IMG, whatsappUrl } from '../data';
import { Button, SectionTitle } from './ui';

export default function EcoFit() {
  return (
    <section id="ecofit" className="py-20 bg-bosque text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-aventura font-semibold uppercase tracking-widest text-sm mb-2">Gimnasio</p>
          <h2 className="text-4xl md:text-5xl">EcoFit Gym</h2>
          <p className="mt-4 text-white/85 text-lg">
            Un espacio integral de salud, deporte y recreación al aire libre, en armonía con el entorno natural.
          </p>
        </div>
        <img src={IMG.gimnasio} alt="Gimnasio EcoFit" loading="lazy" className="w-full h-60 object-cover rounded-2xl mb-10 bg-bosque-claro" />
        <div className="grid md:grid-cols-2 gap-6">
          {GYM.map((g) => (
            <div key={g.grupo} className="bg-white/10 rounded-2xl p-6">
              <h3 className="text-2xl mb-4 text-aventura">{g.grupo}</h3>
              <ul className="divide-y divide-white/15">
                {g.items.map((i) => (
                  <li key={i.nombre} className="flex justify-between gap-4 py-2.5">
                    <span>
                      {i.nombre}
                      {i.nota && <span className="block text-xs text-white/70">{i.nota}</span>}
                    </span>
                    <span className="font-semibold">{i.precio}</span>
                  </li>
                ))}
              </ul>
              {g.nota && <p className="mt-3 text-xs text-white/70">{g.nota}</p>}
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button href={whatsappUrl('Hola, quiero información de los planes de EcoFit Gym.')}>Consultar planes por WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}
