import React from 'react';

export default function MarqueeDivider() {
  const words = [
    'ADRENALINA',
    'NATURALEZA',
    'RELAX',
    'AVENTURA',
    'ADRENALINA',
    'NATURALEZA',
    'RELAX',
    'AVENTURA',
    'ADRENALINA',
    'NATURALEZA',
    'RELAX',
    'AVENTURA',
  ];

  return (
    <div className="w-full bg-[#181510] text-[#ffb05c] py-5 overflow-hidden whitespace-nowrap rotate-1 scale-105 border-y-4 border-amber-500 shadow-lg relative z-20 my-12">
      <div className="flex w-full overflow-hidden">
        {/* Animated Marquee Strip */}
        <div className="inline-flex gap-12 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {words.map((w, index) => (
            <span 
              key={index} 
              className="text-2xl md:text-4xl font-extrabold uppercase italic tracking-tighter flex items-center gap-12"
            >
              {w} <span className="text-white text-base md:text-xl">●</span>
            </span>
          ))}
        </div>
        {/* Mirror item to achieve continuous loop */}
        <div className="inline-flex gap-12 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap" aria-hidden="true">
          {words.map((w, index) => (
            <span 
              key={`dup-${index}`} 
              className="text-2xl md:text-4xl font-extrabold uppercase italic tracking-tighter flex items-center gap-12"
            >
              {w} <span className="text-white text-base md:text-xl">●</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
