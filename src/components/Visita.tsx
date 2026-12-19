import React, { useState } from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone, Plus } from 'lucide-react';
import { FAQ, INFO, NORMAS, whatsappUrl } from '../data';
import { Button, SectionTitle } from './ui';

export default function Visita() {
  const [abierta, setAbierta] = useState<number | null>(0);
  return (
    <>
      <section id="saber" className="bg-crema py-20">
        <SectionTitle title="Antes de visitarnos" />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-2xl">Normas y recargos</h3>
            <ul className="divide-y divide-bosque/15 border-y border-bosque/15">
              {NORMAS.map((n) => (
                <li key={n} className="py-3">
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-2xl">Preguntas frecuentes</h3>
            <div className="divide-y divide-bosque/15 border-y border-bosque/15">
              {FAQ.map((f, i) => {
                const open = abierta === i;
                return (
                  <div key={f.p}>
                    <button
                      className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left font-semibold"
                      aria-expanded={open}
                      aria-controls={`faq-${i}`}
                      onClick={() => setAbierta(open ? null : i)}
                    >
                      {f.p}
                      <Plus
                        aria-hidden
                        className="size-5 shrink-0 transition-transform duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
                        style={{ transform: open ? 'rotate(45deg)' : 'none' }}
                      />
                    </button>
                    <div id={`faq-${i}`} role="region" className="acc" data-open={open}>
                      <div>
                        <p className="pb-4 text-suave">{f.r}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="visitanos" className="bg-white py-20">
        <SectionTitle title="Cómo llegar" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <ul className="space-y-4 text-lg">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-aventura-texto" />
              {INFO.ubicacion}
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden className="mt-1 size-5 shrink-0 text-aventura-texto" />
              {INFO.horario}
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden className="mt-1 size-5 shrink-0 text-aventura-texto" />
              {INFO.telefonoVisible}
            </li>
            <li className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:flex-wrap">
              <Button href={INFO.waze} variant="dark">
                <Navigation aria-hidden className="size-4" />
                Waze
              </Button>
              <Button href={INFO.maps} variant="dark">
                Google Maps
              </Button>
            </li>
          </ul>
          <div className="rounded-2xl bg-crema p-8">
            <h3 className="text-3xl">Eventos y team building</h3>
            <p className="mt-3 text-suave">
              Los go karts y el gotcha sirven para actividades de equipo. Cotiza tu convivio, cumpleaños o actividad
              empresarial.
            </p>
            <Button
              href={whatsappUrl('Hola, quiero cotizar un evento o team building en Valle Escondido.')}
              className="mt-5"
            >
              <MessageCircle aria-hidden className="size-4" />
              Cotizar por WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
