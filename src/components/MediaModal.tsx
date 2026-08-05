import React, { useState } from 'react';
import { X, Play, Pause, FastForward, Volume2, Sparkles, Film } from 'lucide-react';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MediaModal({ isOpen, onClose }: MediaModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  const scenes = [
    {
      title: 'Amanecer en el Valle',
      desc: 'Las montañas sagradas revelando el follaje boscoso de coníferas bajo las primeras luces de la mañana.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj5KNgbgCElZj8K5ANARMuYr6E_RQyCl581iZza9QuCB24ZFhm2odFc6Hv27ABnswP1f2Odx2blmNizrMNRTlsjqbc-WslpdiOQwrS7mL8CPp7mT_orLyL6NxeNTg6JWlGA0hviiOyszzxLsfJInRVHcTWkPVjsHr3yM3RN6AFeDRVPRCspl3AZ0DpDyU3cJFWSeNETROr1FyxvFFL4POYaTyJkMc6vlSGYJiVCdSh1tRdpWiSCUi20rvgNv4F4Nhn4fxo-jTLfEA'
    },
    {
      title: 'Ráfaga y VelocidadExtrema',
      desc: 'Competidores cruzando el vértice de la curva 4 en los karts con motores a punto de nieve.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3V2qzobKzpwF6jtG_sonSJ5LM_pt2QTb-gqYl5cdkhFvepNln5TQ4S5UHisiy_OI2o1jRjlhjE2TKgkqICaZkThpBsRAbtf6DeqvLjyiVmfYq_X1FVMrglI5nbwYQe1-YE6pT9_nHebnFqjq_y0dSNb9__-SndNzzyndeyWyOvUtsdzpSrbvcdQi0gc1dCEW2cjqoClRlELxM66cwBv-tUhfTw_3ddYQfZGzWPqUzIssCfe_HXFcgSgI7Unbo3pEja1rQPa2L5oM'
    },
    {
      title: 'Senderos en Columpio',
      desc: 'Soportes de cuerda suspendidos entre abetos para caminatas alpinas de equilibrio absoluto.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuANJfzzv9U_gMUayOlDQofnx-Le6EKwXlg_rn_DTHOWo5v34kfdd87BPw4EsKpTwqLlGAAHWR4BsmBnRJvp4ELkTy3ov58ScefSgKe3D_sB1oS1rTHDMdrf9VpZ2so9u2_GsvYgkuWKvzLXoQ4pF40kGuTF3DNqxI1PdUjCjJWs5n4tzOd2ABt7Zmv5PrO-EPAoBrYbQsm-qHBiPRTuxUnCnPzGarlw9-7K_LeCxSUNqLjl9ozl-2ym9SecptpFmwonFhrjL9S15Mw'
    }
  ];

  if (!isOpen) return null;

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % scenes.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in text-white">
      <div className="bg-neutral-950 border border-neutral-800 rounded-3xl max-w-3xl w-full overflow-hidden relative shadow-2xl">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 z-20 bg-black/60 hover:bg-amber-500 hover:text-neutral-900 rounded-full p-2 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cinematic Screen Window Frame */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          <img 
            src={scenes[activeSlide].image} 
            alt="Cinematic frame Valle Escondido" 
            className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'scale-105 saturate-[1.12]' : 'scale-100 blur-[2px]'}`}
          />
          
          {/* Cover gradient layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

          {/* Caption overlays */}
          <div className="absolute bottom-6 left-6 right-6 space-y-1.5 pointer-events-none">
            <span className="text-amber-500 text-[10px] uppercase font-black tracking-widest flex items-center gap-1">
              <Film className="w-3.5 h-3.5" /> METRAJE EXCLUSIVO • ESCENA {activeSlide + 1}/{scenes.length}
            </span>
            <h4 className="text-xl md:text-2xl font-black">{scenes[activeSlide].title}</h4>
            <p className="text-neutral-300 text-xs md:text-sm max-w-lg leading-relaxed">
              {scenes[activeSlide].desc}
            </p>
          </div>

          {/* Central pause indicator icon */}
          {!isPlaying && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neutral-900/80 p-5 rounded-full border border-neutral-800 animate-pulse">
              <Play className="w-8 h-8 text-amber-500 fill-amber-500" />
            </div>
          )}
        </div>

        {/* Video Control Bar Player */}
        <div className="p-4 md:p-6 bg-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2.5 rounded-full bg-neutral-850 hover:bg-amber-500 hover:text-neutral-900 transition-colors text-amber-500 cursor-pointer"
              title={isPlaying ? "Pausar" : "Reproducir"}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            
            <button 
              onClick={nextSlide}
              className="p-2.5 rounded-full bg-neutral-850 hover:bg-neutral-800 transition-colors text-white cursor-pointer"
              title="Siguiente Escena"
            >
              <FastForward className="w-5 h-5" />
            </button>

            <span className="text-xs font-mono text-neutral-400">
              0:24 / 2:15 • Audio Stereo
            </span>
          </div>

          {/* Sound bar overlay representation */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Volume2 className="w-4 h-4 text-neutral-400" />
            <div className="h-1 bg-neutral-700 w-24 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 w-[75%]" />
            </div>
            
            <button 
              onClick={nextSlide}
              className="ml-auto sm:ml-4 text-xs font-bold text-amber-500 hover:text-white uppercase tracking-wider flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Siguiente Escena
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
