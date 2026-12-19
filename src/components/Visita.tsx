import React, { useState } from 'react';
import { FAQ, INFO, NORMAS, whatsappUrl } from '../data';
import { Button, SectionTitle } from './ui';

export default function Visita() {
  const [abierta, setAbierta] = useState<number | null>(0);
  return (
    <>
      <section id="saber" className="py-20 bg-crema">
        <SectionTitle kicker="Antes de visitarnos" title="Lo que debes saber">
          Para que tu visita sea perfecta y sin sorpresas.
        </SectionTitle>
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
            <h3 className="text-2xl mb-3">Normas</h3>
            <ul className="space-y-2 text-bosque/85">
              {NORMAS.map((n) => (
                <li key={n} className="flex gap-2">
                  <span className="text-aventura">•</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl mb-3">Preguntas frecuentes</h3>
            <div className="space-y-2">
              {FAQ.map((f, i) => (
                <div key={f.p} className="bg-white rounded-xl shadow-sm">
                  <button
                    className="w-full text-left px-5 py-3 font-semibold flex justify-between gap-3"
                    aria-expanded={abierta === i}
                    onClick={() => setAbierta(abierta === i ? null : i)}
                  >
                    {f.p}
                    <span aria-hidden>{abierta === i ? '−' : '+'}</span>
                  </button>
                  {abierta === i && <p className="px-5 pb-4 text-bosque/80">{f.r}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="visitanos" className="py-20 bg-white">
        <SectionTitle kicker="Visítanos" title="¿Cómo llegar?" />
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-lg">
            <p>📍 {INFO.ubicacion}</p>
            <p>🕒 {INFO.horario}</p>
            <p>📞 {INFO.telefonoVisible}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={INFO.waze} variant="dark">
                Abrir en Waze
              </Button>
              <Button href={INFO.maps} variant="dark">
                Google Maps
              </Button>
              <Button href={whatsappUrl('Hola, quisiera información del Ecoparque Valle Escondido.')}>WhatsApp</Button>
            </div>
          </div>
          <div className="rounded-2xl bg-crema p-8 text-center">
            <h3 className="text-3xl mb-2">Eventos y team building</h3>
            <p className="text-bosque/80 mb-5">
              Go karts y gotcha para fomentar el trabajo en equipo. Cotiza tu convivio, cumpleaños o actividad empresarial.
            </p>
            <Button href={whatsappUrl('Hola, quiero cotizar un evento o team building en Valle Escondido.')}>Cotizar evento</Button>
          </div>
        </div>
      </section>
    </>
  );
}
