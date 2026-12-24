import React from 'react';
import { Check } from 'lucide-react';
import { Producto, q, whatsappUrl } from '../data';

/** Encabezado de sección: título a la izquierda, apoyo a la derecha. Sin etiquetas decorativas. */
export function SectionTitle({
  title,
  children,
  dark = false,
}: {
  title: string;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
      <h2 className={`text-4xl md:text-5xl ${dark ? 'text-white' : 'text-bosque'}`}>{title}</h2>
      {children && (
        <p className={`max-w-md text-lg ${dark ? 'text-white/85' : 'text-suave'}`}>{children}</p>
      )}
    </div>
  );
}

type Variant = 'primary' | 'ghost' | 'dark';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-aventura text-bosque hover:bg-[#ffa03c]',
  ghost: 'bg-white/10 text-white ring-1 ring-inset ring-white/70 hover:bg-white/20',
  dark: 'bg-bosque text-white hover:bg-bosque-claro',
};

export function Button({
  href,
  children,
  variant = 'primary',
  className = '',
  label,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`press inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-semibold ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/**
 * Tarjeta de producto. Si el producto tiene enlace de pago, el botón paga en línea;
 * si no, abre WhatsApp con el pedido escrito. El texto del botón dice cuál de los dos es.
 */
export function ProductCard({ p, reserva = false }: { p: Producto; reserva?: boolean }) {
  const enLinea = Boolean(p.payUrl);
  const href = enLinea
    ? p.payUrl
    : whatsappUrl(
        `Hola, quiero ${reserva ? 'reservar' : 'comprar'}: ${p.nombre} (${q(p.precio)}). ¿Me ayudan a completar el pago?`,
      );
  const texto = enLinea ? 'Pagar en línea' : reserva ? 'Reservar por WhatsApp' : 'Pedir por WhatsApp';
  return (
    <article className="flex flex-col rounded-2xl bg-white p-6 shadow-[0_8px_25px_rgba(15,61,46,0.08)]">
      <h3 className="text-2xl text-bosque">{p.nombre}</h3>
      <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span className="nums font-display text-4xl text-aventura-texto">{q(p.precio)}</span>
        {p.etiquetaPrecio && <span className="text-sm text-suave">{p.etiquetaPrecio}</span>}
      </p>
      <ul className="mt-4 flex-1 space-y-2 text-base text-bosque">
        {p.detalle.map((d) => (
          <li key={d} className="flex gap-2">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-bosque-claro" />
            <span>{d}</span>
          </li>
        ))}
      </ul>
      {p.nota && <p className="mt-4 border-t border-bosque/10 pt-3 text-base text-suave">{p.nota}</p>}
      <Button href={href} className="mt-5 w-full" label={`${texto}: ${p.nombre}`}>
        {texto}
      </Button>
    </article>
  );
}

/** Contador con botones grandes (−/+). El valor se anuncia a lectores de pantalla. */
export function Stepper({
  id,
  label,
  hint,
  value,
  onChange,
  min = 0,
  max = 99,
}: {
  id: string;
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
}) {
  const btn =
    'press grid size-11 shrink-0 place-items-center rounded-full bg-bosque text-xl font-semibold text-white disabled:bg-bosque/25 disabled:text-white/70';
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0">
        <p id={`${id}-l`} className="font-semibold">
          {label}
        </p>
        {hint && <p className="text-base text-suave">{hint}</p>}
      </div>
      <div role="group" aria-labelledby={`${id}-l`} className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className={btn}
          aria-label={`Quitar uno: ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <output className="nums w-9 text-center text-xl font-semibold" aria-live="polite">
          {value}
        </output>
        <button
          type="button"
          className={btn}
          aria-label={`Agregar uno: ${label}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}
