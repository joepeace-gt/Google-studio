import React, { useState } from 'react';
import { Clock, Phone, MapPin, Copy, Check, Car, Train, Landmark } from 'lucide-react';

export default function Directions() {
  const [copied, setCopied] = useState(false);
  const [travelMode, setTravelMode] = useState<'driving' | 'transit'>('driving');

  const address = "Carretera Solares Km 14.5, Valle Escondido, El Bosque";
  const coords = "19.3451° N, 99.4120° W";

  const handleCopy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="directions-section" className="py-24 px-4 bg-neutral-50 relative scroll-mt-24">
      {/* Wave divider line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />

      <div className="max-w-4xl mx-auto text-center mb-16">
        <span className="text-amber-500 font-extrabold text-xs tracking-widest uppercase block mb-1">CÓMO LLEGAR</span>
        <h2 className="text-4xl sm:text-5xl font-black mb-3 text-neutral-900 leading-tight">
          Where the adventure begins
        </h2>
        <p className="text-neutral-500 text-sm md:text-base max-w-lg mx-auto font-medium leading-relaxed">
          Located in the heart of the mountains, just 30 minutes from the city. Escape easily on weekends!
        </p>
      </div>

      <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur-md border border-neutral-200/50 rounded-3xl p-4 md:p-8 overflow-hidden shadow-xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Left Column: Scenic Valley location image with marker */}
          <div className="w-full h-[320px] md:h-[400px] rounded-2xl overflow-hidden bg-neutral-100 relative shadow-inner group">
            <img 
              alt="Map view of the park location in the mountains" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcFLDowcts0plnVVM9cadfe_J-PlXvlVGUXVWwQDojbHpkgsV2U4tjSIoIH9uWspJHMKf12NXyEcFl_yKFyShGrVdQu8B_QEVL-9PLrxv_-dcJaNa-B365N3gti9JV9T0F6M14wnX7oadtrNC_PzCm4kImnHBZWlJ7edMyU8nCSnnBtU8Vxahb15Okjn6rZhsN50vufSxRBIxTa-xLe3lnQ6VJpgRcanD836RbORfN-0UdjvLJZ1Tro0gk1bs8FwXy62kv3L3EETk" 
            />
            {/* Visual glow absolute mask */}
            <div className="absolute inset-0 bg-neutral-900/10" />

            {/* Bouncing Pin */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -top-12 -left-6 bg-neutral-900 text-white text-[10px] font-black rounded-lg px-2.5 py-1 py-1.5 shadow-md whitespace-nowrap uppercase tracking-wider animate-bounce flex items-center gap-1">
                  📍 Valle Escondido
                </div>
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-2xl animate-[bounce_2s_infinite] border-2 border-white">
                  <MapPin className="w-6 h-6 text-neutral-900 fill-white" />
                </div>
                <div className="w-8 h-2 bg-black/30 rounded-full filter blur-[2px] mx-auto mt-1 shrink-0 scale-y-50" />
              </div>
            </div>
          </div>

          {/* Right Column: Direction parameters and hours */}
          <div className="p-2 md:p-4 space-y-8">
            <div className="space-y-6">
              
              {/* Opening Hours Info Card */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-600 shadow-sm shrink-0">
                  <Clock className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-lg text-neutral-900 leading-snug">Horarios de Entrada</h4>
                  <p className="text-neutral-500 text-sm">Lunes a Viernes: 10:00 AM - 6:00 PM</p>
                  <p className="text-neutral-500 text-sm">Sábado y Domingo: 09:00 AM - 8:00 PM</p>
                </div>
              </div>

              {/* Contact Card */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-600 shadow-sm shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-lg text-neutral-900 leading-snug">Contacto & Cotizaciones</h4>
                  <p className="text-neutral-500 text-sm">+1 (555) 123-4567</p>
                  <p className="text-neutral-500 text-sm text-neutral-600 hover:underline">info@valleescondido.com</p>
                </div>
              </div>

              {/* Address indicator with copy button */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-600 shadow-sm shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1 w-full">
                  <h4 className="font-extrabold text-lg text-neutral-900 leading-snug">Ubicación Precisa</h4>
                  <p className="text-neutral-500 text-sm">{address}</p>
                  <div className="flex gap-2 items-center mt-2.5">
                    <button 
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? '¡Copiado!' : 'Copiar Dirección'}</span>
                    </button>
                    <span className="text-[10px] text-neutral-400 font-mono hidden sm:inline">{coords}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Travel modes guide */}
            <div className="bg-neutral-50 p-4 rounded-2xl space-y-3.5 border border-neutral-100">
              <div className="flex gap-2 border-b border-neutral-200 pb-2">
                <button 
                  onClick={() => setTravelMode('driving')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    travelMode === 'driving' ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  <Car className="w-3.5 h-3.5" /> En Auto (30 Min)
                </button>
                <button 
                  onClick={() => setTravelMode('transit')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    travelMode === 'transit' ? 'bg-neutral-900 text-white' : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                >
                  <Train className="w-3.5 h-3.5" /> En Tranvía/Bus (50 Min)
                </button>
              </div>

              {travelMode === 'driving' ? (
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Toma la Autopista Sur Poniente hasta la salida "San Carlos / El Bosque". Continúa recto por 4 km hasta visualizar el pórtico ecológico del parque de Valle Escondido. Estacionamiento gratuito disponible para todos los visitantes.
                </p>
              ) : (
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Toma la Línea 3 del metro hasta la terminal "La Sierra". Transborda de forma directa a la línea de autobuses ecológicos "Ruta Verde" que hace parada autorizada en la entrada principal del parque cada 20 minutos.
                </p>
              )}
            </div>

            {/* Outer Link */}
            <div className="pt-2">
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Valle Escondido Solares")}`}
                target="_blank"
                rel="noreferrer"
                className="block w-full py-4 rounded-xl border-2 border-neutral-900 hover:bg-neutral-900 text-neutral-900 hover:text-white font-extrabold text-sm tracking-wide text-center transition-all duration-300 shadow-md shadow-neutral-900/5"
              >
                Abrir en Google Maps Real
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
