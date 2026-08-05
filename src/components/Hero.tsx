import React from 'react';
import { ArrowDown, Play, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenFilm: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onOpenFilm, onExploreClick }: HeroProps) {
  return (
    <header className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden bg-radial from-amber-500/10 via-transparent to-transparent">
      
      {/* Decorative Blur Spheres for 3D Atmosphere */}
      <div className="absolute top-1/4 right-[10%] w-72 h-72 bg-amber-400/20 rounded-full blur-3xl animate-[pulse_6s_ease-in-out_infinite] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 bg-stone-300/30 rounded-full blur-3xl animate-[pulse_8s_ease-in-out_infinite] pointer-events-none" />

      {/* Center 3D Clay Render Landscape Representation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25 md:opacity-45 mix-blend-multiply transition-opacity duration-300">
        <img 
          alt="Abstract 3D clay render of a park landscape with soft lighting" 
          className="w-[450px] md:w-[650px] h-[450px] md:h-[650px] object-cover rounded-full filter blur-[1px] animate-[pulse_5s_infinite]" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj5KNgbgCElZj8K5ANARMuYr6E_RQyCl581iZza9QuCB24ZFhm2odFc6Hv27ABnswP1f2Odx2blmNizrMNRTlsjqbc-WslpdiOQwrS7mL8CPp7mT_orLyL6NxeNTg6JWlGA0hviiOyszzxLsfJInRVHcTWkPVjsHr3yM3RN6AFeDRVPRCspl3AZ0DpDyU3cJFWSeNETROr1FyxvFFL4POYaTyJkMc6vlSGYJiVCdSh1tRdpWiSCUi20rvgNv4F4Nhn4fxo-jTLfEA" 
          style={{
            maskImage: 'radial-gradient(circle, black 40%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 75%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center gap-6">
        
        {/* Est 2024 pill */}
        <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full border border-neutral-300/70 bg-white/60 backdrop-blur-md text-[10px] font-extrabold tracking-[0.25em] text-neutral-600 uppercase mb-2 shadow-sm animate-bounce">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          EST. 2024 • VALLE ESCONDIDO
        </span>

        {/* Big Displays Title */}
        <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] text-neutral-900 select-none drop-shadow-sm">
          VIVÍ LA <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 font-extrabold">
            EXPERIENCIA
          </span>
        </h1>

        {/* Paragraph Description */}
        <p className="mt-6 max-w-xl text-base sm:text-lg md:text-xl text-neutral-600 font-medium leading-relaxed">
          Disconnect from the routine. Reconnect with adrenaline and nature in a space designed for pure freedom.
        </p>

        {/* Action Group */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
          <button 
            onClick={onExploreClick}
            className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-neutral-900 hover:bg-amber-500 text-white hover:text-neutral-900 px-8 py-4 font-bold tracking-wide transition-all duration-300 shadow-lg shadow-neutral-900/10 cursor-pointer"
          >
            <span>Explorar Parque</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
          </button>
          
          <button 
            onClick={onOpenFilm}
            className="flex items-center gap-2 px-6 py-4 font-bold text-neutral-800 hover:text-amber-500 transition-colors duration-200 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md text-amber-500 hover:scale-105 transition-transform">
              <Play className="w-5 h-5 fill-amber-500" />
            </div>
            Ver Película
          </button>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div 
        onClick={onExploreClick}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 cursor-pointer transition-opacity group"
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 group-hover:text-amber-600">
          DESPLAZARSE (SCROLL)
        </span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-neutral-800 to-transparent group-hover:h-12 transition-all duration-300" />
      </div>
    </header>
  );
}
