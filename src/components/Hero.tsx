import React, { useState } from 'react';
import { IMG, INFO, VIDEO } from '../data';
import { Button } from './ui';

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);
  return (
    <section id="inicio" className="relative min-h-[88vh] flex items-center text-white overflow-hidden bg-bosque">
      <img src={VIDEO.poster || IMG.hero} alt="" className="absolute inset-0 w-full h-full object-cover" />
      {videoOk && (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={VIDEO.poster || IMG.hero}
          onError={() => setVideoOk(false)}
        >
          <source src={VIDEO.webm} type="video/webm" onError={() => undefined} />
          <source src={VIDEO.mp4} type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/50 to-bosque/20" />
      <div className="relative max-w-6xl mx-auto px-4 pt-24 pb-16">
        <p className="inline-block rounded-full bg-white/15 px-4 py-1 text-sm mb-5">
          📍 Huité, Zacapa · Abierto todos los días 9:30 a.m. – 6:30 p.m.
        </p>
        <h1 className="text-5xl md:text-7xl max-w-3xl leading-[1.05]">
          No necesitas ir lejos para vivir la <span className="text-aventura">aventura</span>
        </h1>
        <p className="mt-5 text-xl max-w-2xl text-white/90">
          Piscinas, go karts en la única pista de asfalto del oriente, gotcha, lanchitas, hospedaje y camping,
          rodeado de naturaleza.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#experiencias">Ver atracciones</Button>
          <Button href="#tarifas" variant="ghost">
            Comprar entradas
          </Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/85">
          <li>Entrada desde Q35</li>
          <li>Go karts desde Q25</li>
          <li>Hospedaje desde Q525</li>
          <li>Camping Q150 por persona</li>
        </ul>
      </div>
      <span className="sr-only">{INFO.nombre}</span>
    </section>
  );
}
