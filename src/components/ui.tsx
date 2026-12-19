import React from 'react';
import { INFO, Producto, q, whatsappUrl } from '../data';

export function SectionTitle({ kicker, title, children }: { kicker?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-10 px-4">
      {kicker && <p className="text-aventura font-semibold uppercase tracking-widest text-sm mb-2">{kicker}</p>}
      <h2 className="text-4xl md:text-5xl text-bosque">{title}</h2>
      {children && <p className="mt-4 text-bosque/75 text-lg">{children}</p>}
    </div>
  );
}

export function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'dark';
  className?: string;
}) {
  const styles = {
    primary: 'bg-aventura text-white hover:bg-aventura-oscuro',
    ghost: 'bg-white/10 text-white border border-white/60 hover:bg-white/20',
    dark: 'bg-bosque text-white hover:bg-bosque-claro',
  }[variant];
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold transition-colors ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

/** Tarjeta de producto con botón de compra: enlace de pago si existe, si no WhatsApp. */
export function ProductCard({ p, cta = 'Comprar' }: { p: Producto; cta?: string }) {
  const href = p.payUrl || whatsappUrl(`Hola, quiero ${p.nombre} (${q(p.precio)}). ¿Me ayudan a completar la compra?`);
  return (
    <article className="relative flex flex-col bg-white rounded-2xl p-6 shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
      {p.destacado && (
        <span className="absolute -top-3 left-6 bg-aventura text-white text-xs font-semibold px-3 py-1 rounded-full">
          {p.destacado}
        </span>
      )}
      <h3 className="text-2xl text-bosque">{p.nombre}</h3>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-4xl text-aventura">{q(p.precio)}</span>
        {p.etiquetaPrecio && <span className="text-sm text-bosque/70">{p.etiquetaPrecio}</span>}
      </p>
      <ul className="mt-4 space-y-2 text-sm text-bosque/85 flex-1">
        {p.detalle.map((d) => (
          <li key={d} className="flex gap-2">
            <span className="text-laguna">✔</span>
            <span>{d}</span>
          </li>
        ))}
      </ul>
      {p.nota && <p className="mt-4 text-xs text-bosque/65 border-t border-bosque/10 pt-3">{p.nota}</p>}
      <Button href={href} className="mt-5 w-full">
        {cta} +
      </Button>
    </article>
  );
}

export { INFO };
