import { Check, CreditCard } from 'lucide-react';
import { HAY_PAGO_EN_LINEA, HOSPEDAJE, IMG, INFO, PAGOS, q, whatsappUrl } from '../data';
import { Button, SectionTitle } from './ui';

export default function Hospedaje() {
  return (
    <section id="hospedaje" className="bg-crema py-20">
      <SectionTitle title="Hospedaje y camping">
        Todos incluyen 2 días de acceso al Ecoparque. Check-in {INFO.checkIn}, check-out {INFO.checkOut}
      </SectionTitle>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <img
          {...IMG.alojamiento}
          sizes="(min-width: 1024px) 450px, 100vw"
          alt="Alojamiento del Ecoparque Valle Escondido"
          loading="lazy"
          width={800}
          height={1000}
          className="aspect-[4/5] w-full rounded-2xl bg-bosque object-cover lg:sticky lg:top-24 lg:col-span-5 lg:self-start"
        />

        <div className="lg:col-span-7">
          <ul className="divide-y divide-bosque/15 border-y border-bosque/15">
            {HOSPEDAJE.map((p) => {
              const enLinea = Boolean(p.payUrl);
              const href = enLinea
                ? p.payUrl
                : whatsappUrl(`Hola, quiero reservar: ${p.nombre} (${q(p.precio)}). ¿Qué fechas tienen disponibles?`);
              const texto = enLinea ? 'Pagar en línea' : 'Reservar por WhatsApp';
              return (
                <li key={p.id} className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                  <div>
                    <h3 className="text-2xl text-bosque">{p.nombre}</h3>
                    <p className="mt-1 text-suave">{p.etiquetaPrecio}</p>
                    <ul className="mt-3 space-y-1.5 text-base">
                      {p.detalle.map((d) => (
                        <li key={d} className="flex gap-2">
                          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-bosque-claro" />
                          {d}
                        </li>
                      ))}
                    </ul>
                    {p.nota && <p className="mt-3 text-base font-semibold text-aventura-texto">{p.nota}</p>}
                  </div>
                  <div className="sm:text-right">
                    <p className="nums font-display text-4xl text-aventura-texto">{q(p.precio)}</p>
                    <Button href={href} className="mt-3 w-full sm:w-auto" label={`${texto}: ${p.nombre}`}>
                      {texto}
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-2xl">Cómo reservar</h3>
              <ol className="list-decimal space-y-2 pl-5">
                <li>{HAY_PAGO_EN_LINEA ? 'Elige alojamiento y escríbenos, o paga en línea.' : 'Elige alojamiento y escríbenos por WhatsApp.'}</li>
                <li>Confirma con el anticipo del {PAGOS.anticipo}.</li>
                <li>Envía {PAGOS.requisitos.map((r) => r.charAt(0).toLowerCase() + r.slice(1)).join(' y ')}.</li>
              </ol>
            </div>
            <div>
              <h3 className="mb-3 text-2xl">Depósito o transferencia</h3>
              <ul className="space-y-2">
                {PAGOS.cuentas.map((c) => (
                  <li key={c.banco} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl bg-white px-4 py-3">
                    <span className="font-semibold">{c.banco}</span>
                    <span className="nums select-all font-mono">
                      {(c.numero.match(/.{1,4}/g) ?? [c.numero]).map((g, i) => (
                        <span key={i}>
                          {i > 0 && <wbr />}
                          {g}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-start gap-2 text-sm text-suave">
                <CreditCard aria-hidden className="mt-0.5 size-4 shrink-0" />
                {HAY_PAGO_EN_LINEA ? PAGOS.tarjeta : PAGOS.tarjetaPronto}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
