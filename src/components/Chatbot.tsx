import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { BOTONES, responderA } from '../chat';
import { whatsappUrl } from '../data';

interface Mensaje {
  de: 'yo' | 'bot';
  texto: string;
}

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

  const agregar = (pregunta: string, respuesta: string) =>
    setMsgs((m) => [...m, { de: 'yo', texto: pregunta }, { de: 'bot', texto: respuesta }]);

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
          className="fixed inset-x-3 bottom-40 z-50 flex max-h-[70dvh] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-bosque/15 sm:inset-x-auto sm:right-6 sm:w-96 lg:bottom-24"
        >
          <div className="bg-bosque px-5 py-4 text-white">
            <p className="font-display text-xl">Asistente del Ecoparque</p>
            <p className="text-base text-white/85 [@media(max-height:500px)]:hidden">Respuestas automáticas con el tarifario vigente.</p>
          </div>
          <div role="log" aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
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
          {/* Una sola fila deslizable: en teléfono, varias filas dejaban sin espacio a las respuestas */}
          <div role="group" aria-label="Temas frecuentes" className="flex shrink-0 gap-2 [@media(max-height:500px)]:hidden overflow-x-auto overscroll-x-contain border-t border-bosque/10 px-4 py-3">
            {BOTONES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => agregar(t.boton!, t.respuesta)}
                className="press min-h-11 shrink-0 whitespace-nowrap rounded-full bg-crema px-4 text-base font-semibold text-bosque ring-1 ring-inset ring-bosque/30 hover:bg-bosque/10"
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
              agregar(v, responderA(v));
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
              enterKeyHint="send"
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
            className="flex min-h-12 shrink-0 items-center justify-center gap-2 border-t border-bosque/10 px-4 font-semibold underline underline-offset-4"
          >
            <MessageCircle aria-hidden className="size-4" />
            Hablar con una persona
          </a>
        </div>
      )}
    </>
  );
}
