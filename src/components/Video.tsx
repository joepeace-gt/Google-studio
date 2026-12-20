import React from 'react';
import { VIDEO } from '../data';
import { SectionTitle } from './ui';

/** Spot completo del parque. No se descarga hasta que la persona pulsa reproducir. */
export default function Video() {
  return (
    <section id="video" className="bg-bosque py-20 on-dark">
      <SectionTitle title="Conoce el parque" dark>
        Un recorrido de un minuto por las piscinas, la pista de go karts, el campo de gotcha y el hospedaje.
      </SectionTitle>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <video
          className="aspect-video w-full rounded-2xl bg-black"
          controls
          playsInline
          preload="none"
          poster={VIDEO.spotPoster}
          aria-label="Recorrido en video por el Ecoparque Valle Escondido"
        >
          <source src={VIDEO.spot} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
