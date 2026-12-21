import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CAMPING_MIN, CHURRASQUERA, RECARGO_ALIMENTOS, precioDe, q, whatsappUrl } from '../data';
import { SectionTitle, Stepper } from './ui';

interface Linea {
  id: string;
  label: string;
  hint: string;
  precio: number;
  grupo: 'Entrada' | 'Aventura' | 'Alojamiento';
  /** Texto del resumen: cómo se llama una unidad */
  unidad: string;
}

const LINEAS: Linea[] = [
  { id: 'entradas', label: 'Personas que ingresan', hint: 'Adultos y niños de 5 a 12 años', precio: precioDe('ingreso-general'), grupo: 'Entrada', unidad: 'entradas' },
  { id: 'alimentos', label: 'Con descorche de alimentos', hint: `Recargo de ${q(RECARGO_ALIMENTOS)} por persona`, precio: RECARGO_ALIMENTOS, grupo: 'Entrada', unidad: 'personas con alimentos propios' },
  { id: 'mascotas', label: 'Mascotas', hint: 'Solo raza pequeña y con correa', precio: precioDe('ingreso-mascota'), grupo: 'Entrada', unidad: 'mascotas' },
  { id: 'churrasquera', label: 'Churrasquera alquilada', hint: 'Si no traes la tuya', precio: CHURRASQUERA, grupo: 'Entrada', unidad: 'churrasqueras' },
  { id: 'kart-tierra', label: 'Go kart · terracería', hint: '2 vueltas', precio: precioDe('kart-tierra'), grupo: 'Aventura', unidad: 'go kart de terracería' },
  { id: 'kart-asfalto', label: 'Go kart · asfalto', hint: '4 minutos', precio: precioDe('kart-asfalto'), grupo: 'Aventura', unidad: 'go kart de asfalto' },
  { id: 'gotcha-basico', label: 'Gotcha · básico', hint: '50 balas', precio: precioDe('gotcha-basico'), grupo: 'Aventura', unidad: 'gotcha básico' },
  { id: 'gotcha-pro', label: 'Gotcha · pro', hint: '120 balas', precio: precioDe('gotcha-pro'), grupo: 'Aventura', unidad: 'gotcha pro' },
  { id: 'megadobe-1', label: 'Megadobe #1', hint: 'Por noche · 3 personas', precio: precioDe('megadobe-1'), grupo: 'Alojamiento', unidad: 'noches en Megadobe #1' },
  { id: 'megadobe-2', label: 'Megadobe #2', hint: 'Por noche · 5 personas', precio: precioDe('megadobe-2'), grupo: 'Alojamiento', unidad: 'noches en Megadobe #2' },
  { id: 'bungalo', label: 'Bungaló familiar', hint: 'Por noche · 6 a 8 personas', precio: precioDe('bungalo'), grupo: 'Alojamiento', unidad: 'noches en el Bungaló familiar' },
  { id: 'camping', label: 'Camping', hint: 'Por persona', precio: precioDe('camping'), grupo: 'Alojamiento', unidad: 'personas en camping' },
];
const GRUPOS = ['Entrada', 'Aventura', 'Alojamiento'] as const;

export default function Cotizador() {
  const [cant, setCant] = useState<Record<string, number>>({ entradas: 4 });
  // El descorche aplica a todo el grupo: quien entra con alimentos puede compartirlos con los demás.
  const [descorche, setDescorche] = useState(false);
  const n = (id: string) => (id === 'alimentos' ? (descorche ? cant.entradas ?? 0 : 0) : cant[id] ?? 0);
  const set = (id: string) => (v: number) => setCant((c) => ({ ...c, [id]: v }));

  const avisoCamping = n('camping') >= 1 && n('camping') < CAMPING_MIN;
  const items = LINEAS.filter((l) => n(l.id) > 0).map((l) => ({ ...l, cantidad: n(l.id), subtotal: n(l.id) * l.precio }));
  const total = items.reduce((s, i) => s + i.subtotal, 0);

  const mensaje =
    items.length === 0
      ? ''
      : `Hola, armé esta cotización en el sitio del Ecoparque Valle Escondido:\n` +
        items.map((i) => `• ${i.cantidad} ${i.unidad}: ${q(i.subtotal)}`).join('\n') +
        `\nTotal estimado: ${q(total)}.` +
        (avisoCamping ? `\nNota: el camping requiere un mínimo de ${CAMPING_MIN} personas; ¿me ayudan a confirmarlo?` : '') +
        `\n¿Me ayudan a confirmarla?`;

  return (
    <section id="cotizador" className="bg-crema py-20 md:py-24">
      <SectionTitle title="Arma tu cotización">
        Agrega lo que necesitas y mira el total al instante. Lo confirmamos por WhatsApp.
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <div className="space-y-6">
          {GRUPOS.map((g) => (
            <fieldset key={g} className="min-w-0 rounded-2xl bg-white p-5 sm:p-6">
              <legend className="px-2 font-display text-2xl text-bosque">{g}</legend>
              <div className="divide-y divide-bosque/15">
                {LINEAS.filter((l) => l.grupo === g).map((l) =>
                  l.id === 'alimentos' ? (
                    <label key={l.id} htmlFor={`c-${l.id}`} className="flex cursor-pointer items-start justify-between gap-4 py-3">
                      <span className="min-w-0">
                        <span className="block font-semibold">{l.label}</span>
                        <span className="block text-base text-suave">
                          Aplica a todas las personas del grupo: la entrada sube a {q(precioDe('ingreso-alimentos'))} por persona ({q(precioDe('ingreso-general'))} + {q(RECARGO_ALIMENTOS)}). No se aplica solo a una parte del grupo: no es posible controlar dentro del parque quién ingresa alimentos y quién no.
                        </span>
                      </span>
                      <input
                        id={`c-${l.id}`}
                        type="checkbox"
                        checked={descorche}
                        onChange={(e) => setDescorche(e.target.checked)}
                        className="mt-1 size-7 shrink-0 cursor-pointer accent-bosque"
                      />
                    </label>
                  ) : (
                  <Stepper
                    key={l.id}
                    id={`c-${l.id}`}
                    label={l.label}
                    hint={`${l.hint} · ${q(l.precio)}`}
                    value={n(l.id)}
                    onChange={set(l.id)}
                    max={99}
                  />
                  ),
                )}
              </div>
              {g === 'Alojamiento' && avisoCamping && (
                <p role="status" className="mt-3 rounded-xl bg-aventura/20 px-4 py-3 font-semibold text-bosque">
                  El camping requiere un mínimo de {CAMPING_MIN} personas. Lo confirmamos por WhatsApp.
                </p>
              )}
            </fieldset>
          ))}
        </div>

        <aside aria-labelledby="resumen-t" className="h-fit rounded-2xl bg-bosque p-6 text-white sm:p-8 lg:sticky lg:top-24">
          <h3 id="resumen-t" className="text-2xl">
            Tu cotización
          </h3>
          {items.length === 0 ? (
            <p className="mt-4 text-white/85">Agrega personas o actividades para ver el total.</p>
          ) : (
            <ul className="mt-4 divide-y divide-white/20">
              {items.map((i) => (
                <li key={i.id} className="flex items-baseline justify-between gap-4 py-2">
                  <span className="min-w-0">
                    {i.cantidad} × {i.label}
                  </span>
                  <span className="nums shrink-0 font-semibold">{q(i.subtotal)}</span>
                </li>
              ))}
            </ul>
          )}
          {avisoCamping && (
            <p role="status" className="mt-4 rounded-xl bg-white/15 px-4 py-3 text-base">
              El camping requiere un mínimo de {CAMPING_MIN} personas.
            </p>
          )}
          <p className="mt-5 flex items-baseline justify-between border-t border-white/30 pt-4 text-xl" aria-live="polite">
            <span>Total estimado</span>
            <span className="nums font-display text-4xl text-aventura">{q(total)}</span>
          </p>
          {items.length > 0 ? (
            <a
              href={whatsappUrl(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="press mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-aventura px-6 py-3 font-semibold text-bosque hover:bg-[#ffa03c]"
            >
              <MessageCircle aria-hidden className="size-5" />
              Enviar cotización por WhatsApp
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3 font-semibold text-white/70"
            >
              <MessageCircle aria-hidden className="size-5" />
              Enviar cotización por WhatsApp
            </button>
          )}
          <p className="mt-4 text-base text-white/85">
            Es un cálculo con el tarifario vigente. El hospedaje incluye 2 días de acceso al Ecoparque: te confirmamos cuántas entradas cubre.
            El alquiler de casa de acampar parte de Q50 y se cotiza aparte.
          </p>
        </aside>
      </div>
    </section>
  );
}
