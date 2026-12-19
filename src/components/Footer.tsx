import React from 'react';
import { INFO } from '../data';

export default function Footer() {
  return (
    <footer className="bg-bosque text-white/85 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <p className="font-display text-2xl text-white">
            Valle <span className="text-aventura">Escondido</span>
          </p>
          <p className="text-sm mt-1">{INFO.ubicacion}</p>
          <p className="text-sm">{INFO.horario}</p>
        </div>
        <div className="text-sm space-y-1">
          <a className="block hover:text-aventura" href={INFO.facebook} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          {INFO.instagram && (
            <a className="block hover:text-aventura" href={INFO.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          <p>WhatsApp {INFO.telefonoVisible}</p>
        </div>
      </div>
      <p className="max-w-6xl mx-auto px-4 mt-8 text-xs text-white/60">
        © {new Date().getFullYear()} Ecoparque Valle Escondido. Precios en quetzales, sujetos a cambio sin previo aviso.
      </p>
    </footer>
  );
}
