import React, { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { CHURRASQUERA, INFO, PAGOS, RECARGO_ALIMENTOS, precioDe, q, whatsappUrl } from '../data';

interface Mensaje {
  de: 'yo' | 'bot';
  texto: string;
}

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const TEMAS: { id: string; boton: string; claves: RegExp; respuesta: string }[] = [
  {
    id: 'horario',
    boton: 'Horario',
    claves: /horario|hora|abren|abierto|cierran|festivo|feriado|domingo/,
    respuesta: `Abrimos de 9:30 a.m. a 6:00 p.m. ${INFO.diasAbierto}`,
  },
  {
    id: 'precios',
    boton: 'Precios de entrada',
    claves: /precio|cuesta|entrada|cobran|costo|tarifa|valor/,
    respuesta: `La entrada es de ${q(precioDe('ingreso-general'))} por persona, adultos y niños de 5 a 12 años. Incluye piscinas, áreas verdes y zonas de descanso. Mascotas: ${q(precioDe('ingreso-mascota'))}.`,
  },
  {
    id: 'comida',
    boton: 'Llevar comida',
    claves: /comida|alimento|churrasc|llevar|comer|bebida|cerveza|licor/,
    respuesta: `Puedes traer tus alimentos con un recargo de ${q(RECARGO_ALIMENTOS)} por persona (la entrada queda en ${q(precioDe('ingreso-alimentos'))}). El recargo aplica a todo el grupo. Trae tu churrasquera o alquila una por ${q(CHURRASQUERA)}. No se permite el ingreso de bebidas.`,
  },
  {
    id: 'mascotas',
    boton: 'Mascotas',
    claves: /mascota|perro|gato/,
    respuesta: `Sí, solo de raza pequeña y con correa, con un cargo de ${q(precioDe('ingreso-mascota'))}.`,
  },
  {
    id: 'aventura',
    boton: 'Go karts y gotcha',
    claves: /kart|gotcha|paintball|aventura|pista/,
    respuesta: `Go kart de terracería ${q(precioDe('kart-tierra'))} (2 vueltas) y de asfalto ${q(precioDe('kart-asfalto'))} (4 min). Gotcha básico ${q(precioDe('gotcha-basico'))} (50 balas) y pro ${q(precioDe('gotcha-pro'))} (120 balas), con marcadora, gas y equipo de protección.`,
  },
  {
    id: 'hospedaje',
    boton: 'Hospedaje y camping',
    claves: /hospedaje|alojamiento|dormir|cabana|megadobe|bungalo|camping|acampar|noche|habitacion/,
    respuesta: `Megadobe #1 ${q(precioDe('megadobe-1'))} (3 personas), Megadobe #2 ${q(precioDe('megadobe-2'))} (5), Bungaló familiar ${q(precioDe('bungalo'))} (6 a 8) y camping ${q(precioDe('camping'))} por persona. Incluyen 2 días de acceso al Ecoparque. Check-in ${INFO.checkIn} y check-out ${INFO.checkOut}`,
  },
  {
    id: 'pago',
    boton: 'Cómo pagar',
    claves: /pago|pagar|reserva|reservar|anticipo|deposito|transferencia|tarjeta|cuenta/,
    respuesta: `Las reservas se confirman con ${PAGOS.anticipo} de anticipo, comprobante de pago y copia del DPI del titular. Puedes pagar por transferencia o depósito (Banrural o BI). ${PAGOS.tarjetaPronto}`,
  },
  {
    id: 'ubicacion',
    boton: 'Cómo llegar',
    claves: /donde|ubicacion|direccion|llegar|mapa|waze|queda/,
    respuesta: `Estamos en ${INFO.ubicacion}. Abre la ruta en Waze: ${INFO.waze}`,
  },
];

const SALUDO: Mensaje = {
  de: 'bot',
  texto: 'Hola, soy el asistente automático del Ecoparque. Elige un tema o escríbeme tu pregunta.',
};

export default function Chatbot() {
  const [abierto, setAbierto] = useState(false);
  const [msgs, setMsgs] = useState<Mensaje[]>([SALUDO]);
  const [texto, setTexto] = useState('');
  const fin = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    fin.current?.scrollIntoView({ block: 'end' });
  }, [msgs, abierto]);

  useEffect(() => {
    if (!abierto) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierto]);

  const responder = (pregunta: string, tema?: (typeof TEMAS)[number]) => {
    const t = tema ?? TEMAS.find((x) => x.claves.test(norm(pregunta)));
    const bot: Mensaje = t
      ? { de: 'bot', texto: t.respuesta }
      : {
          de: 'bot',
          texto:
            'No tengo esa respuesta. Escríbenos por WhatsApp y una persona te atiende: ' +
            `${INFO.telefonoVisible}. También puedes armar tu cotización en la sección "Arma tu cotización".`,
        };
    setMsgs((m) => [...m, { de: 'yo', texto: pregunta }, bot]);
  };

  return (
    <>
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls="chat-panel"
        onClick={() => setAbierto((a) => !a)}
        className="press fixed bottom-24 right-4 z-40 flex min-h-12 items-center gap-2 rounded-full bg-bosque px-5 font-semibold text-white shadow-lg lg:bottom-6 lg:right-6"
      >
        {abierto ? <X aria-hidden className="size-5" /> : <Bot aria-hidden className="size-5" />}
        {abierto ? 'Cerrar chat' : 'Preguntas'}
      </button>

      {abierto && (
        <div
          id="chat-panel"
          role="dialog"
          aria-label="Asistente automático del Ecoparque"
          className="fixed inset-x-3 bottom-40 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-bosque/15 sm:inset-x-auto sm:right-6 sm:w-96 lg:bottom-24"
        >
          <div className="bg-bosque px-5 py-4 text-white">
            <p className="font-display text-xl">Asistente del Ecoparque</p>
            <p className="text-base text-white/85">Respuestas automáticas con el tarifario vigente.</p>
          </div>
          <div role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 ${
                  m.de === 'yo' ? 'ml-auto bg-bosque text-white' : 'bg-crema text-bosque'
                }`}
              >
                {m.texto}
              </p>
            ))}
            <div ref={fin} />
          </div>
          <div className="flex flex-wrap gap-2 border-t border-bosque/10 px-4 py-3">
            {TEMAS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => responder(t.boton, t)}
                className="press min-h-11 rounded-full bg-crema px-4 text-base font-semibold text-bosque ring-1 ring-inset ring-bosque/30 hover:bg-bosque/10"
              >
                {t.boton}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-bosque/10 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              const v = texto.trim();
              if (!v) return;
              responder(v);
              setTexto('');
            }}
          >
            <label htmlFor="chat-in" className="sr-only">
              Escribe tu pregunta
            </label>
            <input
              id="chat-in"
              ref={input}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Escribe tu pregunta"
              className="min-h-12 min-w-0 flex-1 rounded-full border border-bosque/40 px-4 text-base"
            />
            <button
              type="submit"
              aria-label="Enviar pregunta"
              className="press grid size-12 shrink-0 place-items-center rounded-full bg-aventura text-bosque"
            >
              <Send aria-hidden className="size-5" />
            </button>
          </form>
          <a
            href={whatsappUrl('Hola, tengo una pregunta sobre el Ecoparque Valle Escondido.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 border-t border-bosque/10 px-4 font-semibold underline underline-offset-4"
          >
            <MessageCircle aria-hidden className="size-4" />
            Hablar con una persona por WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
