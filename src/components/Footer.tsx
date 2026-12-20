import React from 'react';
import { INFO, whatsappUrl } from '../data';

export default function Footer() {
  return (
    <footer className="bg-bosque pb-28 pt-10 text-white/90 lg:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row">
        <div>
          <p className="font-display text-2xl text-white">
            Valle <span className="text-aventura">Escondido</span>
          </p>
          <p className="mt-1">{INFO.ubicacion}</p>
          <p>{INFO.horario}</p>
        </div>
        <div className="space-y-1">
          <a
            className="flex min-h-11 items-center underline underline-offset-4 hover:text-aventura"
            href={INFO.facebook}
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
          {INFO.instagram && (
            <a
              className="flex min-h-11 items-center underline underline-offset-4 hover:text-aventura"
              href={INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          )}
          {INFO.tiktok && (
            <a
              className="flex min-h-11 items-center underline underline-offset-4 hover:text-aventura"
              href={INFO.tiktok}
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          )}
          <a className="flex min-h-11 items-center underline underline-offset-4 hover:text-aventura" href={whatsappUrl('Hola, quiero información del Ecoparque Valle Escondido.')} target="_blank" rel="noopener noreferrer">WhatsApp {INFO.telefonoVisible}</a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-5 sm:px-8 text-sm text-white/80">
        © {new Date().getFullYear()} Ecoparque Valle Escondido. Precios en quetzales, sujetos a cambio.
      </p>
    </footer>
  );
}
