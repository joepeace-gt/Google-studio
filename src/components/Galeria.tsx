import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { GALERIA } from '../data';
import { SectionTitle } from './ui';

export default function Galeria() {
  const [abierta, setAbierta] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const origen = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (abierta !== null && !d.open) d.showModal();
    if (abierta === null && d.open) d.close();
  }, [abierta]);

  const cerrar = () => {
    setAbierta(null);
    origen.current?.focus();
  };

  return (
    <section id="galeria" className="bg-crema py-20 md:py-24">
      <SectionTitle title="Galería">Así se vive un día en el Ecoparque. Toca una foto para verla grande.</SectionTitle>
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 sm:px-8 md:grid-cols-3 md:gap-5">
        {GALERIA.map((g, i) => (
          <li key={g.foto.src}>
            <button
              type="button"
              className="zoom block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-bosque/10"
              aria-label={`Ver foto: ${g.alt}`}
              onClick={(e) => {
                origen.current = e.currentTarget;
                setAbierta(i);
              }}
            >
              <img {...g.foto} sizes="(min-width: 768px) 360px, 50vw" alt={g.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dlg}
        aria-label="Foto ampliada"
        onClose={() => setAbierta(null)}
        onClick={(e) => e.target === dlg.current && cerrar()}
        className="m-auto max-h-[92vh] w-[min(92vw,64rem)] overflow-visible rounded-2xl bg-transparent p-0 backdrop:bg-black/80"
      >
        {abierta !== null && (
          <figure className="relative">
            <img
              src={GALERIA[abierta].foto.src}
              alt={GALERIA[abierta].alt}
              className="max-h-[80vh] w-full rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-white">{GALERIA[abierta].alt}</figcaption>
            <button
              type="button"
              autoFocus
              aria-label="Cerrar foto"
              onClick={cerrar}
              className="press absolute right-2 top-2 grid size-11 place-items-center rounded-full bg-bosque text-white"
            >
              <X aria-hidden className="size-5" />
            </button>
          </figure>
        )}
      </dialog>
    </section>
  );
}
