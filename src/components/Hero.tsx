import React, { useRef, useState } from 'react';
import { Clock, MapPin, Pause, Play, Ticket } from 'lucide-react';
import { IMG, VIDEO } from '../data';
import { Button } from './ui';

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);
  // Con "reducir movimiento" no se reproduce el video de fondo: queda la foto.
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const poster = VIDEO.poster || IMG.piscinas;
  return (
    <section id="inicio" className="on-dark relative flex min-h-[85svh] items-end overflow-hidden bg-bosque text-white">
      <img
        src={poster}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[50%_35%]"
      />
      {videoOk && !reduce && (
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-cover object-[50%_35%]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden
        >
          <source src={VIDEO.webm} type="video/webm" />
          <source src={VIDEO.mp4} type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/60 to-bosque/10" />
      {videoOk && !reduce && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Pausar el video de fondo' : 'Reproducir el video de fondo'}
          className="press absolute right-4 top-20 z-10 grid size-11 place-items-center rounded-full bg-bosque/70 text-white hover:bg-bosque md:right-6"
        >
          {playing ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5" />}
        </button>
      )}

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8 pb-14 pt-32 md:pb-20">
        <h1 className="rise max-w-4xl text-[min(3rem,12vw)] leading-[1.02] md:text-7xl" style={{ '--i': 0 } as React.CSSProperties}>
          Ecoparque <span className="text-aventura">Valle Escondido</span>
        </h1>
        <p className="rise mt-5 max-w-2xl text-xl text-white/95" style={{ '--i': 1 } as React.CSSProperties}>
          Piscinas, go karts, gotcha, lanchitas, hospedaje y camping en Huité, Zacapa.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--i': 2 } as React.CSSProperties}>
          <Button href="#tarifas">Ver tarifas</Button>
          <Button href="#visitanos" variant="ghost">
            Cómo llegar
          </Button>
        </div>
        <p className="rise mt-4 max-w-xl text-lg text-white" style={{ '--i': 2 } as React.CSSProperties}>
          No necesitas reservar: llegas, pagas tu ingreso y listo.
        </p>
        <ul className="rise mt-10 flex flex-wrap gap-x-8 gap-y-3 text-base text-white" style={{ '--i': 3 } as React.CSSProperties}>
          <li className="flex items-center gap-2">
            <Clock aria-hidden className="size-5 text-aventura" />
            Todos los días, 9:30 a.m. a 6:00 p.m.
          </li>
          <li className="flex items-center gap-2">
            <Ticket aria-hidden className="size-5 text-aventura" />
            Entrada Q35
          </li>
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-5 text-aventura" />
            Km. 141 ruta al Atlántico
          </li>
        </ul>
      </div>
    </section>
  );
}
