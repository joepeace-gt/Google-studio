import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { FERIADOS, whatsappUrl } from '../data';
import { SectionTitle, Stepper } from './ui';

const NOMBRES_DIA = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const fmtLargo = new Intl.DateTimeFormat('es-GT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fmtMes = new Intl.DateTimeFormat('es-GT', { month: 'long', year: 'numeric' });

const clave = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const hoy = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export default function Reserva() {
  const inicio = useMemo(hoy, []);
  const [mes, setMes] = useState(() => new Date(inicio.getFullYear(), inicio.getMonth(), 1));
  const [sel, setSel] = useState<Date | null>(null);
  const [adultos, setAdultos] = useState(2);
  const [ninos, setNinos] = useState(0);
  const [mascotas, setMascotas] = useState(0);
  const [apartar, setApartar] = useState(false);

  const mesTitulo = fmtMes.format(mes).replace(/^./, (c) => c.toUpperCase());
  const primero = (mes.getDay() + 6) % 7; // lunes = 0
  const diasEnMes = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
  const esMesActual = mes.getFullYear() === inicio.getFullYear() && mes.getMonth() === inicio.getMonth();
  const celdas: (Date | null)[] = [
    ...Array.from({ length: primero }, () => null),
    ...Array.from({ length: diasEnMes }, (_, i) => new Date(mes.getFullYear(), mes.getMonth(), i + 1)),
  ];

  // En feriados y días festivos no se aparta ningún área: se ocupan por orden de llegada.
  const feriado = sel ? FERIADOS.some((f) => f.fecha === clave(sel)) : false;
  const apartarArea = apartar && !feriado;

  const grupo = `${adultos} adulto${adultos === 1 ? '' : 's'} y ${ninos} niño${ninos === 1 ? '' : 's'}${
    mascotas ? `, con ${mascotas} mascota${mascotas === 1 ? '' : 's'}` : ''
  }`;
  const mensaje = sel
    ? apartarArea
      ? `Hola, quiero apartar un área del Ecoparque Valle Escondido para mi grupo el ${fmtLargo.format(sel)}. Seremos ${grupo}. ¿Me confirman?`
      : `Hola, quiero avisar mi visita al Ecoparque Valle Escondido el ${fmtLargo.format(sel)}. Seremos ${grupo}. ¿Me confirman?`
    : '';

  return (
    <section id="reservar" className="bg-white py-20 md:py-24">
      <SectionTitle title="Avísanos que vienes (opcional)">
        No necesitas reservar para entrar: llegas, pagas tu ingreso y listo. Escríbenos solo si quieres hospedarte o apartar un área
        para tu grupo.
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-12">
        <div className="rounded-2xl bg-crema p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              className="press grid size-11 place-items-center rounded-full bg-bosque text-white disabled:bg-bosque/25"
              aria-label="Mes anterior"
              disabled={esMesActual}
              onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1, 1))}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <h3 className="text-xl sm:text-2xl" aria-live="polite">
              {mesTitulo}
            </h3>
            <button
              type="button"
              className="press grid size-11 place-items-center rounded-full bg-bosque text-white"
              aria-label="Mes siguiente"
              onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1))}
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
          <div role="grid" aria-label={`Calendario de ${fmtMes.format(mes)}`} className="grid grid-cols-7 gap-1">
            {NOMBRES_DIA.map((n) => (
              <div key={n} role="columnheader" className="py-1 text-center text-base font-semibold text-suave">
                <abbr title={n} className="no-underline">
                  {n.charAt(0).toUpperCase()}
                </abbr>
              </div>
            ))}
            {celdas.map((d, i) =>
              d ? (
                <button
                  key={i}
                  type="button"
                  role="gridcell"
                  aria-label={fmtLargo.format(d)}
                  aria-pressed={sel?.getTime() === d.getTime()}
                  disabled={d < inicio}
                  onClick={() => setSel(d)}
                  className={`press nums min-h-11 rounded-lg text-base font-semibold disabled:text-bosque/30 ${
                    sel?.getTime() === d.getTime()
                      ? 'bg-bosque text-white'
                      : d.getTime() === inicio.getTime()
                        ? 'bg-white text-bosque ring-2 ring-inset ring-aventura-texto'
                        : 'bg-white text-bosque hover:bg-bosque/10'
                  }`}
                >
                  {d.getDate()}
                </button>
              ) : (
                <div key={i} role="gridcell" aria-hidden />
              ),
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl bg-crema p-6 sm:p-8">
          <div className="divide-y divide-bosque/15">
            <Stepper id="r-ad" label="Adultos" value={adultos} onChange={setAdultos} min={1} />
            <Stepper id="r-ni" label="Niños" hint="De 5 a 12 años" value={ninos} onChange={setNinos} />
            <Stepper id="r-ma" label="Mascotas" hint="Solo raza pequeña y con correa" value={mascotas} onChange={setMascotas} />
            <div className="py-3">
              <label
                htmlFor="r-area"
                className={`flex items-start justify-between gap-4 ${feriado ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
              >
                <span className="min-w-0">
                  <span className="block font-semibold">Apartar un área del parque</span>
                  <span className="block text-base text-suave">Para grupos que quieran estar juntos o con más privacidad.</span>
                </span>
                <input
                  id="r-area"
                  type="checkbox"
                  checked={apartarArea}
                  disabled={feriado}
                  aria-describedby={feriado ? 'r-area-feriado' : undefined}
                  onChange={(e) => setApartar(e.target.checked)}
                  className="mt-1 size-7 shrink-0 accent-bosque"
                />
              </label>
              {feriado && (
                <p id="r-area-feriado" role="status" className="mt-2 rounded-xl bg-aventura/20 px-4 py-3 font-semibold">
                  En feriados y días festivos no se reservan áreas: se ocupan por orden de llegada.
                </p>
              )}
            </div>
          </div>
          <div className="mt-6">
            <p className="min-h-12 text-lg" aria-live="polite">
              {sel ? (
                <>
                  Visita: <strong>{fmtLargo.format(sel)}</strong>
                </>
              ) : (
                'Toca un día del calendario para continuar.'
              )}
            </p>
            {sel ? (
              <a
                href={whatsappUrl(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="press mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-aventura px-6 py-3 font-semibold text-bosque hover:bg-[#ffa03c]"
              >
                <MessageCircle aria-hidden className="size-5" />
                Avisar por WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-bosque/15 px-6 py-3 font-semibold text-bosque/70"
              >
                <MessageCircle aria-hidden className="size-5" />
                Avisar por WhatsApp
              </button>
            )}
            <p className="mt-3 text-base text-suave">
              Se abre WhatsApp con tu mensaje listo.{apartarArea && ' El área queda confirmada cuando te respondemos.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
