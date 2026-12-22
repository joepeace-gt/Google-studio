import { GYM, IMG, whatsappUrl } from '../data';
import { Button, SectionTitle } from './ui';

export default function EcoFit() {
  return (
    <section id="ecofit" className="on-dark bg-bosque py-20 text-white">
      <SectionTitle title="Gimnasio EcoFit" dark>
        Salud, deporte y recreación al aire libre, junto a la naturaleza.
      </SectionTitle>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img
            {...IMG.gimnasio}
            sizes="(min-width: 1024px) 350px, 100vw"
            alt="Gimnasio EcoFit"
            loading="lazy"
            width={600}
            height={600}
            className="aspect-square w-full rounded-2xl bg-bosque-claro object-cover"
          />
          <Button
            href={whatsappUrl('Hola, quiero información de los planes de EcoFit Gym.')}
            className="mt-5 w-full"
          >
            Consultar planes por WhatsApp
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {GYM.map((g) => (
            <div key={g.grupo}>
              <h3 className="mb-2 text-2xl text-aventura">{g.grupo}</h3>
              <ul className="divide-y divide-white/20 border-y border-white/20">
                {g.items.map((i) => (
                  <li key={i.nombre} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="min-w-0 break-words">
                      {i.nombre}
                      {i.nota && <span className="block text-base text-white/80">{i.nota}</span>}
                    </span>
                    <span className="nums shrink-0 font-semibold">{i.precio}</span>
                  </li>
                ))}
              </ul>
              {g.nota && <p className="mt-2 text-base text-white/80">{g.nota}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
