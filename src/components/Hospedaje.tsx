import React from 'react';
import { HOSPEDAJE, INFO, PAGOS, IMG } from '../data';
import { ProductCard, SectionTitle } from './ui';

export default function Hospedaje() {
  return (
    <section id="hospedaje" className="py-20 bg-crema">
      <SectionTitle kicker="Quédate a dormir" title="Hospedaje y camping">
        Todos los alojamientos incluyen 2 días de acceso al Ecoparque. Check-in {INFO.checkIn} · Check-out {INFO.checkOut}
      </SectionTitle>
      <div className="max-w-6xl mx-auto px-4">
        <img
          src={IMG.alojamiento}
          alt="Alojamiento en Valle Escondido"
          loading="lazy"
          className="w-full h-64 md:h-80 object-cover rounded-2xl mb-10 bg-bosque"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-3">
          {HOSPEDAJE.map((p) => (
            <ProductCard key={p.id} p={p} cta="Reservar" />
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
            <h3 className="text-2xl mb-3">Cómo reservar</h3>
            <ol className="list-decimal pl-5 space-y-2 text-bosque/85">
              <li>Elige tu alojamiento y escríbenos por WhatsApp o usa el enlace de pago.</li>
              <li>Confirma con un anticipo del <strong>{PAGOS.anticipo}</strong>.</li>
              <li>Envía {PAGOS.requisitos.join(' y ').toLowerCase()}.</li>
            </ol>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
            <h3 className="text-2xl mb-3">Datos para depósito o transferencia</h3>
            <ul className="space-y-3">
              {PAGOS.cuentas.map((c) => (
                <li key={c.banco} className="flex items-center justify-between gap-3 rounded-xl bg-crema px-4 py-3">
                  <span className="font-semibold">{c.banco}</span>
                  <span className="font-mono text-lg select-all">{c.numero}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-bosque/75">💳 {PAGOS.tarjeta}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
