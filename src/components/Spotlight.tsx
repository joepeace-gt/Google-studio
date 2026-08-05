import React, { useState } from 'react';
import { Star, Map, Compass, Trees, Flag, Heart, Target, Sparkles, X, Milestone } from 'lucide-react';

interface SpotlightProps {
  onOpenBookings: () => void;
}

export default function Spotlight({ onOpenBookings }: SpotlightProps) {
  const [mapOpen, setMapOpen] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const hotspots = [
    {
      id: 'karts',
      name: 'Circuito Go-Karts',
      x: '25%',
      y: '35%',
      desc: 'Pista profesional de alta velocidad de 1.2km protegida por vegetación densa.',
      icon: '🏁'
    },
    {
      id: 'gotcha',
      name: 'Zona Gotcha de Combate',
      x: '65%',
      y: '45%',
      desc: 'Bosque táctico con trincheras, búnkeres de madera rústica y bases de capturar bandera.',
      icon: '🔫'
    },
    {
      id: 'pools',
      name: 'Piscinas de Agua Termal',
      x: '45%',
      y: '75%',
      desc: 'Oasis natural directo del manantial de montaña. Temperatura ideal y aguas cristalinas.',
      icon: '🌊'
    },
    {
      id: 'camping',
      name: 'Domos y Campamento',
      x: '80%',
      y: '20%',
      desc: 'Zona elevada segura con fogateros comunales para contemplar las estrellas.',
      icon: '⛺'
    }
  ];

  return (
    <section id="spotlight" className="relative py-24 overflow-hidden bg-[#181510] text-white scroll-mt-24">
      {/* Background Dots */}
      <div 
        className="absolute inset-0 opacity-15" 
        style={{
          backgroundImage: 'radial-gradient(#4a4a4a 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} 
      />

      {/* Decorative Radial glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        {/* Left column info */}
        <div className="flex-1 space-y-8">
          <div className="inline-flex p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-inner text-amber-400">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>

          <h2 className="text-4xl md:text-7xl font-extrabold leading-[1] tracking-tighter">
            UNLEASH <br /> 
            YOUR <span className="text-amber-500 italic font-black">WILD</span> SIDE
          </h2>

          <p className="text-neutral-400 text-sm md:text-lg max-w-md leading-relaxed">
            Our park is designed for those who crave more than just a walk. Every corner is an adventure, every path a new story. Explore natural treasures in safety.
          </p>

          {/* Numerical indicators */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/5">
            <div className="flex items-start gap-3">
              <Trees className="w-8 h-8 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-3xl font-black text-amber-500 mb-0.5">50+</h4>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black leading-tight">
                  Acres de Bosque Virgen
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Flag className="w-8 h-8 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-3xl font-black text-amber-500 mb-0.5">12</h4>
                <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black leading-tight">
                  Actividades Extremas
                </p>
              </div>
            </div>
          </div>

          {/* Action trigger button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => setMapOpen(true)}
              className="px-8 py-4 bg-amber-500 hover:bg-white text-neutral-900 font-extrabold rounded-full transition-all duration-300 w-full sm:w-auto shadow-lg shadow-amber-500/20 cursor-pointer flex items-center justify-center gap-2"
            >
              <Map className="w-4 h-4" />
              Ver Mapa Interactivo del Parque
            </button>
            
            <button 
              onClick={onOpenBookings}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-extrabold rounded-full transition-all duration-300 w-full sm:w-auto border border-white/10 cursor-pointer"
            >
              Consultar Entradas
            </button>
          </div>
        </div>

        {/* Right column: Graphic preview layered stack */}
        <div className="flex-1 relative w-full h-[380px] sm:h-[480px]">
          {/* Back glows and frames */}
          <div className="absolute top-8 right-8 w-[85%] h-[85%] bg-amber-500 rounded-3xl transform rotate-6 opacity-30 animate-pulse" />
          
          <div className="absolute top-0 right-0 w-[95%] h-[95%] rounded-3xl overflow-hidden shadow-2xl transform hover:scale-[1.01] hover:-rotate-1 transition-all duration-700 bg-neutral-900 border border-white/10">
            <img 
              alt="Wide angle view of extreme park activities in nature" 
              className="w-full h-full object-cover opacity-80" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuANJfzzv9U_gMUayOlDQofnx-Le6EKwXlg_rn_DTHOWo5v34kfdd87BPw4EsKpTwqLlGAAHWR4BsmBnRJvp4ELkTy3ov58ScefSgKe3D_sB1oS1rTHDMdrf9VpZ2so9u2_GsvYgkuWKvzLXoQ4pF40kGuTF3DNqxI1PdUjCjJWs5n4tzOd2ABt7Zmv5PrO-EPAoBrYbQsm-qHBiPRTuxUnCnPzGarlw9-7K_LeCxSUNqLjl9ozl-2ym9SecptpFmwonFhrjL9S15Mw" 
            />
            {/* Visual gradient covering caption text */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
              <span className="text-amber-400 font-extrabold text-[10px] tracking-widest uppercase mb-1.5 flex items-center gap-1">
                <Milestone className="w-3.5 h-3.5" /> AGUAS & SENDEROS
              </span>
              <p className="text-white text-xl md:text-2xl font-extrabold block">Nature Trails</p>
              <p className="text-neutral-400 text-xs md:text-sm mt-0.5">Discover the hidden valley.</p>
            </div>
          </div>

          {/* Floating client testimonial badge exactly mirroring picture layout */}
          <div className="absolute bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white text-neutral-900 p-5 rounded-2xl shadow-2xl max-w-[210px] transform -rotate-3 border border-neutral-100 animate-bounce">
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
              ))}
            </div>
            <p className="text-xs font-extrabold leading-tight text-neutral-800">
              "Best outdoor experience in the region."
            </p>
            <span className="text-[10px] text-neutral-400 font-bold block mt-1">
              — Valle Escondido Client
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Map Overlay Modal */}
      {mapOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl max-w-4xl w-full p-6 relative shadow-2xl overflow-hidden animate-fade-in text-white">
            
            {/* Close button */}
            <button 
              onClick={() => {
                setMapOpen(false);
                setActiveHotspot(null);
              }}
              className="absolute top-5 right-5 z-20 bg-neutral-800 hover:bg-amber-500 hover:text-neutral-900 rounded-full p-2 text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div className="mb-6">
              <span className="text-amber-500 text-[10px] font-black tracking-widest uppercase block mb-1">
                GUÍA DE AVENTURAS
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2">
                <Map className="w-6 h-6 text-amber-500" />
                Mapa de Instalaciones Valle Escondido
              </h3>
              <p className="text-neutral-400 text-xs mt-1">
                Haz clic en los puntos interactivos para explorar cada sección del bosque de aventuras.
              </p>
            </div>

            {/* Interactive Map Layout Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Left Column: Image with overlay nodes representing coordinates */}
              <div className="md:col-span-2 relative aspect-video md:aspect-auto md:h-[400px] rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCFLDowcts0plnVVM9cadfe_J-PlXvlVGUXVWwQDojbHpkgsV2U4tjSIoIH9uWspJHMKf12NXyEcFl_yKFyShGrVdQu8B_QEVL-9PLrxv_-dcJaNa-B365N3gti9JV9T0F6M14wnX7oadtrNC_PzCm4kImnHBZWlJ7edMyU8nCSnnBtU8Vxahb15Okjn6rZhsN50vufSxRBIxTa-xLe3lnQ6VJpgRcanD836RbORfN-0UdjvLJZ1Tro0gk1bs8FwXy62kv3L3EETk" 
                  alt="Park Aerial Location Map preview"
                  className="w-full h-full object-cover opacity-60"
                />

                {/* Hotspot buttons inside map absolute positions */}
                {hotspots.map(h => (
                  <button
                    key={h.id}
                    onClick={() => setActiveHotspot(h.id)}
                    style={{ left: h.x, top: h.y }}
                    className={`absolute w-10 h-10 -ml-5 -mt-5 rounded-full flex items-center justify-center text-lg font-bold shadow-lg transition-all duration-300 ${
                      activeHotspot === h.id 
                        ? 'bg-amber-500 border-2 border-white scale-125 text-neutral-950 z-10 animate-ping-once' 
                        : 'bg-neutral-900/90 border border-amber-500 text-amber-500 hover:scale-110 hover:bg-amber-500 hover:text-neutral-950'
                    } cursor-pointer`}
                    title={h.name}
                  >
                    {h.icon}
                  </button>
                ))}
              </div>

              {/* Right Column: Dynamic Description Panel */}
              <div className="bg-neutral-950 border border-neutral-800/80 p-5 rounded-2xl flex flex-col justify-between h-[300px] md:h-[400px]">
                <div>
                  <h4 className="text-xs uppercase font-extrabold tracking-widest text-neutral-500 pb-2 border-b border-neutral-800">
                    Estación Seleccionada
                  </h4>

                  {activeHotspot ? (
                    (() => {
                      const spot = hotspots.find(h => h.id === activeHotspot);
                      return spot ? (
                        <div className="mt-4 space-y-3 animate-fade-in">
                          <span className="text-3xl block">{spot.icon}</span>
                          <h5 className="text-lg font-black text-amber-500 block">{spot.name}</h5>
                          <p className="text-xs text-neutral-400 leading-relaxed block">{spot.desc}</p>
                        </div>
                      ) : null;
                    })()
                  ) : (
                    <div className="mt-8 text-center text-neutral-500 space-y-2">
                      <p className="text-3xl">🧭</p>
                      <p className="text-xs italic">Toca o haz clic sobre cualquier marcador del mapa para revelar detalles ecológicos de la zona.</p>
                    </div>
                  )}
                </div>

                {/* Action quick link */}
                <button 
                  onClick={() => {
                    setMapOpen(false);
                    onOpenBookings();
                  }}
                  className="w-full mt-4 py-3 bg-neutral-900 border border-neutral-800 hover:border-amber-500 text-amber-500 hover:text-white font-extrabold rounded-xl text-center text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
                >
                  Comprar Pase Completo
                </button>
              </div>

            </div>

            {/* Landscape footnotes */}
            <div className="mt-5 text-right">
              <span className="text-[10px] text-neutral-500 font-mono">
                Coordenadas Geográficas: 19.3451° N, 99.4120° W • Valle Escondido
              </span>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
