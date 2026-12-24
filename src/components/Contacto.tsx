import React, { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { INFO, whatsappUrl } from '../data';
import { SectionTitle } from './ui';

const campo =
  'mt-1 block min-h-12 w-full rounded-xl border border-bosque/40 bg-white px-4 py-3 text-base text-bosque placeholder:text-suave/80';

function Campo({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-e`} role="alert" className="mt-1 text-base font-semibold text-aventura-texto">
          {error}
        </p>
      )}
    </div>
  );
}

function Enviar({ texto }: { texto: string }) {
  return (
    <>
      <button
        type="submit"
        className="press inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-aventura px-6 py-3 font-semibold text-bosque hover:bg-[#ffa03c]"
      >
        <MessageCircle aria-hidden className="size-5" />
        {texto}
      </button>
      <p className="mt-3 text-base text-suave">Se abre WhatsApp con tu mensaje listo para enviar.</p>
    </>
  );
}

const EVENTOS = ['Convivio familiar', 'Cumpleaños', 'Actividad de empresa o team building', 'Otro'];

function FormCotizacion() {
  const [err, setErr] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const errores: Record<string, string> = {};
    if (!v('nombre')) errores.nombre = 'Escribe tu nombre.';
    const personas = Number(v('personas'));
    if (!Number.isInteger(personas) || personas < 1) errores.personas = 'Indica cuántas personas serán (mínimo 1).';
    setErr(errores);
    if (Object.keys(errores).length) {
      (e.currentTarget.elements.namedItem(Object.keys(errores)[0]) as HTMLElement | null)?.focus();
      return;
    }
    const msg =
      `Hola, quiero cotizar un evento en el Ecoparque Valle Escondido.\n` +
      `Nombre: ${v('nombre')}\nTipo de evento: ${v('tipo')}\nPersonas: ${personas}` +
      (v('fecha') ? `\nFecha tentativa: ${v('fecha')}` : '') +
      (v('detalle') ? `\nDetalle: ${v('detalle')}` : '');
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl bg-white p-6 sm:p-8" aria-labelledby="f-cot">
      <h3 id="f-cot" className="text-2xl md:text-3xl">
        Cotizar un evento
      </h3>
      <Campo id="c-nombre" label="Nombre" error={err.nombre}>
        <input id="c-nombre" name="nombre" autoComplete="name" required className={campo} aria-invalid={!!err.nombre} aria-describedby={err.nombre ? 'c-nombre-e' : undefined} />
      </Campo>
      <Campo id="c-tipo" label="Tipo de evento">
        <select id="c-tipo" name="tipo" className={campo}>
          {EVENTOS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Campo>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Campo id="c-personas" label="Cantidad de personas" error={err.personas}>
          <input id="c-personas" name="personas" type="number" inputMode="numeric" min={1} required className={campo} aria-invalid={!!err.personas} aria-describedby={err.personas ? 'c-personas-e' : undefined} />
        </Campo>
        <Campo id="c-fecha" label="Fecha tentativa (opcional)">
          <input id="c-fecha" name="fecha" type="date" className={campo} />
        </Campo>
      </div>
      <Campo id="c-detalle" label="Cuéntanos más (opcional)">
        <textarea id="c-detalle" name="detalle" rows={3} className={campo} placeholder="Actividades que te interesan, hospedaje, comida…" />
      </Campo>
      <Enviar texto="Pedir cotización por WhatsApp" />
    </form>
  );
}

function FormComentario() {
  const [err, setErr] = useState<Record<string, string>>({});

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? '').trim();
    const errores: Record<string, string> = {};
    if (!v('mensaje')) errores.mensaje = 'Escribe tu comentario.';
    setErr(errores);
    if (Object.keys(errores).length) {
      (e.currentTarget.elements.namedItem(Object.keys(errores)[0]) as HTMLElement | null)?.focus();
      return;
    }
    const msg = `Hola, quiero dejar un comentario sobre el Ecoparque Valle Escondido.${v('nombre') ? `\nNombre: ${v('nombre')}` : ''}\n${v('mensaje')}`;
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl bg-white p-6 sm:p-8" aria-labelledby="f-com">
      <h3 id="f-com" className="text-2xl md:text-3xl">
        Déjanos un comentario
      </h3>
      <Campo id="m-nombre" label="Nombre (opcional)">
        <input id="m-nombre" name="nombre" autoComplete="name" className={campo} />
      </Campo>
      <Campo id="m-mensaje" label="Tu comentario" error={err.mensaje}>
        <textarea id="m-mensaje" name="mensaje" rows={5} required className={campo} aria-invalid={!!err.mensaje} aria-describedby={err.mensaje ? 'm-mensaje-e' : undefined} />
      </Campo>
      <Enviar texto="Enviar comentario por WhatsApp" />
    </form>
  );
}

export default function Contacto() {
  return (
    <section id="contacto" className="bg-crema py-20 md:py-24">
      <SectionTitle title="Contacto">
        ¿Un evento, una duda o un comentario? Escríbenos y te respondemos. {INFO.horario}
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
        <FormCotizacion />
        <div className="space-y-8">
          <FormComentario />
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 px-1 text-lg">
            <Phone aria-hidden className="size-5 shrink-0" />
            <a className="font-semibold underline underline-offset-4" href={`tel:+${INFO.whatsapp}`}>
              {INFO.telefonoVisible}
            </a>
            <span className="text-suave">· {INFO.ubicacion}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
