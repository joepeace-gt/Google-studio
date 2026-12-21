import React from 'react';
import { MessageCircle, Navigation } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Experiencias from './components/Experiencias';
import Video from './components/Video';
import Tarifas from './components/Tarifas';
import Hospedaje from './components/Hospedaje';
import Restaurante from './components/Restaurante';
import EcoFit from './components/EcoFit';
import Visita from './components/Visita';
import Paquetes from './components/Paquetes';
import Galeria from './components/Galeria';
import Testimonios from './components/Testimonios';
import Reserva from './components/Reserva';
import Cotizador from './components/Cotizador';
import Contacto from './components/Contacto';
import Chatbot from './components/Chatbot';
import QuedateBanda from './components/QuedateBanda';
import Footer from './components/Footer';
import { INFO, whatsappUrl } from './data';

export default function App() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-aventura focus:px-5 focus:py-3 focus:font-semibold focus:text-bosque"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        <Experiencias />
        <Video />
        <Tarifas />
        <Paquetes />
        <Cotizador />
        <Hospedaje />
        <Restaurante />
        <QuedateBanda />
        <EcoFit />
        <Galeria />
        <Testimonios />
        <Reserva />
        <Visita />
        <Contacto />
      </main>
      <Footer />
      <Chatbot />

      {/* Barra fija en teléfono: las dos acciones que más se usan */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-bosque/10 bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <a
          href={INFO.waze}
          target="_blank"
          rel="noopener noreferrer"
          className="press flex min-h-12 items-center justify-center gap-2 rounded-full bg-bosque font-semibold text-white"
        >
          <Navigation aria-hidden className="size-4" />
          Cómo llegar
        </a>
        <a
          href={whatsappUrl('Hola, quisiera información del Ecoparque Valle Escondido.')}
          target="_blank"
          rel="noopener noreferrer"
          className="press flex min-h-12 items-center justify-center gap-2 rounded-full bg-aventura font-semibold text-bosque"
        >
          <MessageCircle aria-hidden className="size-4" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
