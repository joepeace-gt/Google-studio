import React from 'react';
import { precioDe, q } from '../data';
import { Button } from './ui';

/** Franja corta de venta cruzada hacia el hospedaje, después del restaurante. */
export default function QuedateBanda() {
  return (
    <section aria-labelledby="quedate-t" className="border-y border-bosque/10 bg-crema py-10 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <h2 id="quedate-t" className="text-3xl text-bosque md:text-4xl">
            Si un día no alcanza, quédate
          </h2>
          <p className="mt-2 text-lg text-suave">
            Megadobes desde <strong className="nums text-bosque">{q(precioDe('megadobe-1'))}</strong> por noche
            <span aria-hidden> · </span>
            <span className="block sm:inline">
              Camping <strong className="nums text-bosque">{q(precioDe('camping'))}</strong> por persona
            </span>
          </p>
        </div>
        <Button href="#hospedaje" variant="dark" className="w-full md:w-auto">
          Ver hospedaje
        </Button>
      </div>
    </section>
  );
}
