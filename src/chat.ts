// Respuestas automáticas del asistente. Los precios salen siempre del tarifario en data.ts.
import { CHURRASQUERA, GYM, INFO, MENU, PAGOS, RECARGO_ALIMENTOS, precioDe, q } from './data';

interface Tema {
  id: string;
  /** Texto del botón rápido. Sin él, el tema solo responde a preguntas escritas. */
  boton?: string;
  claves: RegExp;
  respuesta: string;
}

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const precios = MENU.platos.map((p) => p.precio);

/**
 * El orden importa: responde el primer tema que coincide. Van primero los que nombran algo concreto
 * (go kart, camping, mascota) y al final los generales ("cuánto cuesta", "a qué hora"), para que
 * "¿cuánto cuesta el go kart?" no reciba el precio de la entrada.
 */
const TEMAS: Tema[] = [
  {
    id: 'mascotas',
    boton: 'Mascotas',
    claves: /mascota|perr[oa]|perrit|gat[oa]s?\b|gatit/,
    respuesta: `Sí, solo de raza pequeña y con correa, con un cargo de ${q(precioDe('ingreso-mascota'))}.`,
  },
  {
    id: 'gimnasio',
    boton: 'Gimnasio EcoFit',
    claves: /gimnasio|\bgym|ecofit|ecokids|membresia|entrenar/,
    respuesta:
      'Planes del Gimnasio EcoFit:\n' +
      GYM.map((g) => `• ${g.grupo}: ${g.items.map((i) => `${i.nombre} ${i.precio}${i.nota ? ` (${i.nota})` : ''}`).join(', ')}.`).join('\n') +
      `\nPara horarios del gimnasio, escríbenos por WhatsApp: ${INFO.telefonoVisible}.`,
  },
  {
    id: 'aventura',
    boton: 'Go karts y gotcha',
    claves: /\bkart|gokart|gotcha|paintball|aventura|\bpista/,
    respuesta: `Go kart de terracería ${q(precioDe('kart-tierra'))} (2 vueltas) y de asfalto ${q(precioDe('kart-asfalto'))} (4 min). Gotcha básico ${q(precioDe('gotcha-basico'))} (50 balas) y pro ${q(precioDe('gotcha-pro'))} (120 balas), con marcadora, gas y equipo de protección.`,
  },
  {
    id: 'hospedaje',
    boton: 'Hospedaje y camping',
    claves: /hosped|aloja|dormir|cabana|megadobe|bungal|camping|acampar|\bnoche|habitacion|check|quedarse/,
    respuesta: `Megadobe #1 ${q(precioDe('megadobe-1'))} (3 personas), Megadobe #2 ${q(precioDe('megadobe-2'))} (5) y Bungaló familiar ${q(precioDe('bungalo'))} (6 a 8), por noche. Camping ${q(precioDe('camping'))} por persona. Incluyen 2 días de acceso al Ecoparque. Check-in ${INFO.checkIn} y check-out ${INFO.checkOut}`,
  },
  {
    id: 'eventos',
    claves: /evento|cumple|convivio|fiesta|empresa|team ?building|\bgrupo/,
    respuesta: `Cotizamos según el tamaño del grupo. Usa la sección "Arma tu cotización" o el formulario de Contacto, o escríbenos por WhatsApp: ${INFO.telefonoVisible}.`,
  },
  {
    id: 'sin-precio',
    claves: /lancha|lanchita|inflable|zumba/,
    respuesta: `No tengo el precio ni el horario de esa actividad. Consúltalo por WhatsApp: ${INFO.telefonoVisible}.`,
  },
  {
    id: 'restaurante',
    claves: /restaurante|\bmenu|plato|almuerzo|almorzar|desayun|\bcena|hamburguesa|alitas|nachos|carne asada|pollo|papas|cafe\b/,
    respuesta: `Los platos van de ${q(Math.min(...precios))} a ${q(Math.max(...precios))}. Mira el menú completo en la sección "Restaurante".`,
  },
  {
    id: 'comida',
    boton: 'Llevar comida',
    claves: /comida|alimento|churrasc|comer\b|bebida|cerveza|licor|hielera|descorche/,
    respuesta: `Puedes traer tus alimentos con un recargo de ${q(RECARGO_ALIMENTOS)} por persona (la entrada queda en ${q(precioDe('ingreso-alimentos'))}). El recargo aplica a todo el grupo. Trae tu churrasquera o alquila una por ${q(CHURRASQUERA)}. No se permite el ingreso de bebidas.`,
  },
  {
    id: 'ubicacion',
    boton: 'Cómo llegar',
    claves: /\bdonde|ubica|direccion|llegar|\bmapa|waze|\bqueda\b/,
    respuesta: `Estamos en ${INFO.ubicacion}. Abre la ruta en Waze: ${INFO.waze}`,
  },
  {
    id: 'pago',
    boton: 'Cómo pagar',
    claves: /\bpago|pagar|reserv|anticipo|deposit|transfer|tarjeta|\bcuenta/,
    respuesta: `Las reservas se confirman con ${PAGOS.anticipo} de anticipo, comprobante de pago y copia del DPI del titular. Puedes pagar por transferencia o depósito (Banrural o BI). ${PAGOS.tarjetaPronto}`,
  },
  // ---- Generales: siempre al final ----
  {
    id: 'horario',
    boton: 'Horario',
    claves: /horario|\bhoras?\b|\babr[eí]|abiert|cierra|festivo|feriado|domingo/,
    respuesta: `Abrimos de 9:30 a.m. a 6:00 p.m. ${INFO.diasAbierto}`,
  },
  {
    id: 'precios',
    boton: 'Precios de entrada',
    claves: /precio|cuesta|cuanto vale|entrada|cobra|costo|tarifa|valor|piscina|tobogan/,
    respuesta: `La entrada es de ${q(precioDe('ingreso-general'))} por persona, adultos y niños de 5 a 12 años. Incluye piscinas, áreas verdes y zonas de descanso. Mascotas: ${q(precioDe('ingreso-mascota'))}.`,
  },
];

const ORDEN_BOTONES = ['horario', 'precios', 'comida', 'mascotas', 'aventura', 'hospedaje', 'gimnasio', 'pago', 'ubicacion'];
export const BOTONES = ORDEN_BOTONES.map((id) => TEMAS.find((t) => t.id === id)!);

const SIN_RESPUESTA =
  'No tengo esa respuesta. Escríbenos por WhatsApp y una persona te atiende: ' +
  `${INFO.telefonoVisible}. También puedes armar tu cotización en la sección "Arma tu cotización".`;

export const responderA = (pregunta: string) => TEMAS.find((t) => t.claves.test(norm(pregunta)))?.respuesta ?? SIN_RESPUESTA;
