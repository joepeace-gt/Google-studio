import React, { useState } from 'react';
import { Compass, Ticket, Menu, X, Landmark, Heart } from 'lucide-react';

interface NavbarProps {
  onOpenBookings: () => void;
  bookingCount: number;
  onOpenReviews: () => void;
}

export default function Navbar({ onOpenBookings, bookingCount, onOpenReviews }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Container floating nav */}
      <nav 
        id="navbar-root"
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-md border border-neutral-200/50 rounded-full px-4 md:px-8 py-3.5 flex items-center justify-between w-[92vw] max-w-4xl shadow-lg transition-all duration-300 hover:shadow-xl"
      >
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-amber-500/20 group-hover:rotate-12 transition-transform duration-300">
            🌳
          </div>
          <span className="font-extrabold text-sm md:text-base tracking-tight text-neutral-900 group-hover:text-amber-600 transition-colors">
            Valle Escondido
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <button 
            onClick={() => scrollToSection('attractions')}
            className="text-xs font-bold text-neutral-600 hover:text-amber-500 uppercase tracking-widest transition-colors cursor-pointer"
          >
            Atracciones
          </button>
          <button 
            onClick={() => scrollToSection('spotlight')}
            className="text-xs font-bold text-neutral-600 hover:text-amber-500 uppercase tracking-widest transition-colors cursor-pointer"
          >
            Explora El Parque
          </button>
          <button 
            onClick={() => scrollToSection('directions-section')}
            className="text-xs font-bold text-neutral-600 hover:text-amber-500 uppercase tracking-widest transition-colors cursor-pointer"
          >
            Ubicación
          </button>
          <button 
            onClick={onOpenReviews}
            className="text-xs font-bold text-neutral-600 hover:text-amber-500 uppercase tracking-widest transition-colors cursor-pointer"
          >
            Comunidad
          </button>
        </div>

        {/* Action button */}
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenBookings}
            className="bg-neutral-900 hover:bg-amber-500 text-white hover:text-neutral-900 rounded-full py-2 px-4 flex items-center gap-2 text-xs md:text-sm font-bold transition-all duration-300 shadow-md cursor-pointer"
          >
            <Ticket className="w-4 h-4" />
            <span className="hidden sm:inline">Comprar Entradas</span>
            {bookingCount > 0 && (
              <span className="bg-amber-400 text-neutral-900 text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {bookingCount}
              </span>
            )}
          </button>

          {/* Hamburger trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 md:hidden text-neutral-700 hover:text-amber-500 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer menu on top */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex flex-col justify-center items-center gap-8 md:hidden animation-fade-in">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-8 right-8 text-neutral-800 hover:text-amber-500"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-xl">
              🌳
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-neutral-900">
              Valle Escondido
            </span>
          </button>

          <button 
            onClick={() => scrollToSection('attractions')}
            className="text-lg font-bold text-neutral-800 hover:text-amber-500 tracking-wider transition-colors"
          >
            Atracciones
          </button>
          
          <button 
            onClick={() => scrollToSection('spotlight')}
            className="text-lg font-bold text-neutral-800 hover:text-amber-500 tracking-wider transition-colors"
          >
            Explora El Parque
          </button>

          <button 
            onClick={() => scrollToSection('directions-section')}
            className="text-lg font-bold text-neutral-800 hover:text-amber-500 tracking-wider transition-colors"
          >
            Ubicación
          </button>

          <button 
            onClick={() => {
              onOpenReviews();
              setMobileMenuOpen(false);
            }}
            className="text-lg font-bold text-neutral-800 hover:text-amber-500 tracking-wider transition-colors"
          >
            Comunidad / Reseñas
          </button>

          <button 
            onClick={() => {
              onOpenBookings();
              setMobileMenuOpen(false);
            }}
            className="mt-4 bg-amber-500 text-neutral-900 font-bold px-8 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-neutral-900 hover:text-white transition-all"
          >
            <Ticket className="w-5 h-5" />
            Comprar / Mis Entradas
          </button>
        </div>
      )}
    </>
  );
}
