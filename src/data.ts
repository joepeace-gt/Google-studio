// ============================================================
// Datos del Ecoparque Valle Escondido — Tarifario 2026
// Todo lo editable del sitio vive en este archivo.
// ============================================================

export const INFO = {
  ubicacion: 'Km. 141 ruta al Atlántico, Huité, Zacapa, Guatemala',
  horario: 'Todos los días · 9:30 a.m. a 6:00 p.m.',
  diasAbierto: 'Lunes a domingo, los 365 días del año, incluidos los días festivos.',
  whatsapp: '50241499806',
  telefonoVisible: '4149-9806',
  waze: 'https://waze.com/ul/hd48hyp4p9',
  maps: 'https://goo.gl/maps/fTUSyFKKqza1uzgH6',
  facebook: 'https://www.facebook.com/valleescondidohuite/',
  instagram: 'https://www.instagram.com/ecoparquevalleescondido/',
  tiktok: 'https://www.tiktok.com/@valleescondido.club',
  checkIn: '3:00 p.m.',
  checkOut: '12:00 m.',
};

/** Video de portada (hero) y spot completo. Los archivos están en public/video. */
export const VIDEO = {
  mp4: '/video/hero.mp4',
  webm: '/video/hero.webm',
  poster: '/video/hero-poster.jpg',
  spot: '/video/spot.mp4',
  spotPoster: '/video/spot-poster.jpg',
};

// Fotos provisionales tomadas del sitio anterior, ya alojadas en public/img.
// Para cambiar una: reemplazar nombre.webp y nombre-640.webp, y ajustar aquí el ancho del archivo grande.
interface Foto {
  src: string;
  srcSet: string;
}
const foto = (nombre: string, ancho: number): Foto => ({
  src: `/img/${nombre}.webp`,
  srcSet: `/img/${nombre}-640.webp 640w, /img/${nombre}.webp ${ancho}w`,
});
export const IMG = {
  piscinas: foto('piscinas', 960),
  karts: foto('karts', 704),
  gotcha: foto('gotcha', 1400),
  lanchitas: foto('lanchitas', 1070),
  areasVerdes: foto('areasVerdes', 1400),
  gimnasio: foto('gimnasio', 940),
  alojamiento: foto('alojamiento', 1080),
  aquaZumba: foto('aquaZumba', 1200),
  grupoPiscina: foto('grupoPiscina', 1400),
};

export interface Producto {
  id: string;
  nombre: string;
  precio: number; // quetzales
  etiquetaPrecio?: string; // texto extra junto al precio
  detalle: string[]; // viñetas "incluye"
  nota?: string;
  /** Enlace de pago (Visa Link, etc.). Si está vacío, el botón abre WhatsApp con el pedido. */
  payUrl: string;
}

// ---------------- Atracciones ----------------
interface Experiencia {
  id: string;
  titulo: string;
  texto: string;
  imagen: Foto;
  precio: string; // texto corto con el precio o "Incluida en la entrada"
}

/** Cuatro atracciones principales, con foto. */
export const EXPERIENCIAS: Experiencia[] = [
  {
    id: 'karts',
    titulo: 'Go karts',
    texto: 'Pista de asfalto y pista de terracería.',
    imagen: IMG.karts,
    precio: 'Desde Q25',
  },
  {
    id: 'piscinas',
    titulo: 'Piscinas y toboganes',
    texto: 'Piscinas y toboganes, con áreas verdes y zonas de descanso.',
    imagen: IMG.piscinas,
    precio: 'Incluidas en la entrada de Q35',
  },
  {
    id: 'gotcha',
    titulo: 'Gotcha',
    texto: 'Incluye marcadora, gas, equipo de protección y acceso al campo.',
    imagen: IMG.gotcha,
    precio: 'Desde Q65',
  },
  {
    id: 'lanchitas',
    titulo: 'Lanchitas',
    texto: 'Paseo en lanchitas por la laguna del parque.',
    imagen: IMG.lanchitas,
    precio: 'Consulta el precio',
  },
];

/** Más cosas para hacer, sin foto propia. */
export const ADEMAS = [
  { id: 'inflables', titulo: 'Inflables gigantes', texto: 'Para los más pequeños de la casa.' },
  { id: 'verdes', titulo: 'Áreas verdes', texto: 'Zonas de descanso. Churrasquera propia o alquilada por Q35.' },
  { id: 'aqua', titulo: 'Aqua zumba', texto: 'Clases de ejercicio en la piscina.' },
  { id: 'ecofit', titulo: 'Gimnasio EcoFit', texto: 'Pase diario Q15. Planes mensuales y familiares.' },
];

// ---------------- Pasaportes: ingreso ----------------
export const INGRESOS: Producto[] = [
  {
    id: 'ingreso-general',
    nombre: 'Pasaporte general',
    precio: 35,
    etiquetaPrecio: 'por persona · adultos y niños',
    detalle: ['Niños de 5 a 12 años y adultos', 'Acceso a piscinas', 'Áreas verdes y zonas de descanso'],
    payUrl: '',
  },
  {
    id: 'ingreso-alimentos',
    nombre: 'Ingreso con alimentos propios',
    precio: 50,
    etiquetaPrecio: 'por persona',
    detalle: ['Entrada Q35 + recargo Q15 por persona', 'Aplica a adultos y niños'],
    nota: 'Puedes traer tu churrasquera o alquilar una en el parque por Q35. No se permite el ingreso de bebidas de ningún tipo.',
    payUrl: '',
  },
  {
    id: 'ingreso-mascota',
    nombre: 'Mascota',
    precio: 15,
    detalle: ['Solo raza pequeña', 'Siempre con correa'],
    payUrl: '',
  },
];

// ---------------- Aventura y deporte ----------------
export const AVENTURA: Producto[] = [
  {
    id: 'kart-tierra',
    nombre: 'Go kart · Pista de terracería',
    precio: 25,
    etiquetaPrecio: '2 vueltas',
    detalle: ['Pista de terracería'],
    payUrl: '',
  },
  {
    id: 'kart-asfalto',
    nombre: 'Go kart · Pista de asfalto',
    precio: 50,
    etiquetaPrecio: '4 min',
    detalle: ['Aprox. 13 a 17 vueltas', 'Pista de asfalto'],
    payUrl: '',
  },
  {
    id: 'gotcha-basico',
    nombre: 'Gotcha · Paquete básico',
    precio: 65,
    etiquetaPrecio: '50 balas',
    detalle: ['Marcadora y gas', 'Equipo de protección', 'Acceso al campo'],
    payUrl: '',
  },
  {
    id: 'gotcha-pro',
    nombre: 'Gotcha · Paquete pro',
    precio: 100,
    etiquetaPrecio: '120 balas',
    detalle: ['Marcadora y gas', 'Equipo de protección', 'Acceso al campo'],
    payUrl: '',
  },
];

// ---------------- Hospedaje y camping ----------------
export const HOSPEDAJE: Producto[] = [
  {
    id: 'megadobe-1',
    nombre: 'Megadobe #1',
    precio: 525,
    etiquetaPrecio: 'por noche · 3 personas',
    detalle: ['1 cama matrimonial + 1 cama imperial', 'Incluye 2 días de acceso al Ecoparque'],
    nota: 'Promoción para parejas: Q490 por noche.',
    payUrl: '',
  },
  {
    id: 'megadobe-2',
    nombre: 'Megadobe #2',
    precio: 875,
    etiquetaPrecio: 'por noche · 5 personas',
    detalle: ['1 cama king + 1 cama doble + 1 sofá cama doble', 'Incluye 2 días de acceso al Ecoparque'],
    payUrl: '',
  },
  {
    id: 'bungalo',
    nombre: 'Bungaló familiar',
    precio: 1200,
    etiquetaPrecio: 'por noche · 6 a 8 personas',
    detalle: ['2 habitaciones, sala y comedor', 'Cocina equipada y refrigeradora', 'Incluye 2 días de acceso al Ecoparque'],
    payUrl: '',
  },
  {
    id: 'camping',
    nombre: 'Camping',
    precio: 150,
    etiquetaPrecio: 'por persona',
    detalle: ['Uso de baños, seguridad y área de fogatas', 'Incluye 2 días de acceso al Ecoparque'],
    nota: 'Alquiler de casa de acampar desde Q50.',
    payUrl: '',
  },
];

// ---------------- EcoFit Gym ----------------
interface PlanGym {
  grupo: string;
  items: { nombre: string; precio: string; nota?: string }[];
  nota?: string;
}

export const GYM: PlanGym[] = [
  {
    grupo: 'Planes regulares',
    items: [
      { nombre: 'Mensual', precio: 'Q199', nota: 'Inscripción Q100' },
      { nombre: 'Diario', precio: 'Q15', nota: 'Inscripción Q50' },
    ],
  },
  {
    grupo: 'Largo plazo · inscripción gratis',
    items: [
      { nombre: 'Trimestral', precio: 'Q450', nota: '3 pases cortesía GYM + piscina' },
      { nombre: 'Semestral', precio: 'Q750', nota: '5 pases cortesía GYM + piscina' },
      { nombre: 'Anual', precio: 'Q1,200', nota: '7 pases cortesía GYM + piscina' },
    ],
  },
  {
    grupo: 'EcoKids · inscripción gratis',
    items: [
      { nombre: '1 niño', precio: 'Q99' },
      { nombre: '2 niños', precio: 'Q149' },
      { nombre: '3 niños', precio: 'Q199' },
      { nombre: 'Diario', precio: 'Q10' },
    ],
  },
  {
    grupo: 'Planes familiares · inscripción gratis',
    items: [
      { nombre: '2 familiares', precio: 'Q350' },
      { nombre: '3 familiares', precio: 'Q500' },
      { nombre: '4 familiares', precio: 'Q650' },
      { nombre: '5 familiares', precio: 'Q750' },
    ],
    nota: 'Solo núcleo familiar: parejas e hijos. Los niños no aplican. No incluye domingos.',
  },
];

// ---------------- Restaurante ----------------
export const MENU = {
  platos: [
    { nombre: 'Carne asada', precio: 95 },
    { nombre: 'Filete de pollo', precio: 85 },
    { nombre: 'Hamburguesa con papas', precio: 55 },
    { nombre: 'Tortillita de harina', precio: 50 },
    { nombre: 'Alitas (7 unidades)', precio: 50 },
    { nombre: 'Nachos con queso y chilly', precio: 45 },
    { nombre: 'Hot dog con papas', precio: 40 },
    { nombre: 'Papas fritas', precio: 25 },
  ],
  bebidas: [
    { nombre: 'Michelada Gallo', precio: 35 },
    { nombre: 'Cerveza premium', precio: 25 },
    { nombre: 'Cerveza nacional', precio: 20 },
    { nombre: 'Mineral preparada', precio: 25 },
    { nombre: 'Café capuchino', precio: 25 },
    { nombre: 'Café americano', precio: 20 },
    { nombre: 'Chocolate caliente', precio: 20 },
    { nombre: 'Gaseosa / agua', precio: 10 },
  ],
};

// ---------------- Pagos y reservas ----------------
/** Verdadero cuando al menos un producto ya tiene enlace de pago. */
export const HAY_PAGO_EN_LINEA = [...INGRESOS, ...AVENTURA, ...HOSPEDAJE].some((p) => p.payUrl);

export const PAGOS = {
  anticipo: '50%',
  requisitos: ['Comprobante de pago', 'Copia del DPI del titular'],
  cuentas: [
    { banco: 'Banrural', numero: '3509015526' },
    { banco: 'Banco Industrial (BI)', numero: '1852032175' },
  ],
  // TODO: agregar nombre de la cuenta (titular) y tipo (monetaria / ahorro).
  tarjeta: 'Tarjeta de crédito / Visa Link, sin recargo.',
  tarjetaPronto: 'El pago con tarjeta estará disponible pronto.',
};

export const NORMAS = [
  'No se permite el ingreso de bebidas de ningún tipo, alcohólicas o no alcohólicas.',
  'Alimentos propios: recargo de Q15 por persona, adultos y niños. La entrada queda en Q50. Aplica a todo el grupo.',
  'Churrasquera: trae la tuya o alquila una en el parque por Q35.',
  'Mascotas: solo raza pequeña y con correa. Q15.',
  'Hospedaje: check-in 3:00 p.m. y check-out 12:00 m.',
  'Reservas: anticipo del 50%, comprobante de pago y copia del DPI del titular.',
];

export const FAQ = [
  { p: '¿Cuánto cuesta la entrada?', r: 'Q35 por persona, adultos y niños de 5 a 12 años. Incluye piscinas, áreas verdes y zonas de descanso.' },
  { p: '¿Cuál es el horario?', r: 'Abrimos de 9:30 a.m. a 6:00 p.m., de lunes a domingo, los 365 días del año, incluidos los días festivos.' },
  { p: '¿Puedo llevar mi comida?', r: 'Sí, con un recargo de Q15 por persona (la entrada queda en Q50). El recargo aplica a todo el grupo. Puedes traer tu churrasquera o alquilar una por Q35. No se permiten bebidas.' },
  { p: '¿Aceptan mascotas?', r: 'Sí, solo de raza pequeña y con correa, con un cargo de Q15.' },
  { p: '¿Cómo reservo hospedaje o camping?', r: (HAY_PAGO_EN_LINEA ? 'Escríbenos por WhatsApp o usa el enlace de pago. ' : 'Escríbenos por WhatsApp. ') + 'Se confirma con el 50% de anticipo, comprobante de pago y copia del DPI del titular.' },
  { p: '¿Cómo puedo pagar?', r: HAY_PAGO_EN_LINEA ? 'Por transferencia o depósito (Banrural o BI) o con tarjeta mediante enlace de pago, sin recargo.' : 'Por transferencia o depósito (Banrural o BI). El pago con tarjeta estará disponible pronto.' },
  { p: '¿Hacen eventos y team building?', r: 'Sí. Los go karts y el gotcha son ideales para equipos de trabajo. Cotiza por WhatsApp.' },
];

// ---------------- Cargos sueltos usados por el cotizador ----------------
export const RECARGO_ALIMENTOS = 15; // por persona
export const CHURRASQUERA = 35; // alquiler en el parque

/** Precio de un producto del tarifario por su id, para que el cotizador no repita cifras. */
export const precioDe = (id: string): number => {
  const p = [...INGRESOS, ...AVENTURA, ...HOSPEDAJE].find((x) => x.id === id);
  if (!p) throw new Error(`Producto sin precio: ${id}`);
  return p.precio;
};

// ---------------- Paquetes y servicios ----------------
export const PAQUETES = [
  {
    id: 'convivios',
    titulo: 'Convivios y cumpleaños',
    texto: 'Piscinas, toboganes y áreas verdes para celebrar en familia o con amigos.',
    puntos: ['Entrada Q35 por persona', 'Con tus alimentos: Q50 por persona', 'Churrasquera propia o alquilada por Q35'],
    cta: 'Cotizar mi convivio',
    href: '#cotizador',
  },
  {
    id: 'empresas',
    titulo: 'Eventos empresariales',
    texto: 'Go karts y gotcha para actividades de equipo y team building.',
    puntos: ['Go karts desde Q25', 'Gotcha desde Q65, con equipo de protección', 'Cotizamos según el tamaño del grupo'],
    cta: 'Pedir cotización',
    href: '#contacto',
  },
  {
    id: 'alojamiento',
    titulo: 'Alojamiento',
    texto: 'Megadobes, bungaló familiar y camping rodeados de áreas verdes.',
    puntos: ['Desde Q525 por noche', 'Camping: Q150 por persona', 'Incluye 2 días de acceso al Ecoparque'],
    cta: 'Ver alojamiento',
    href: '#hospedaje',
  },
];

// ---------------- Galería ----------------
export const GALERIA: { foto: Foto; alt: string }[] = [
  { foto: IMG.piscinas, alt: 'Piscinas y toboganes del Ecoparque' },
  { foto: IMG.karts, alt: 'Go karts en la pista del parque' },
  { foto: IMG.gotcha, alt: 'Campo de gotcha' },
  { foto: IMG.lanchitas, alt: 'Lanchitas en la laguna del parque' },
  { foto: IMG.areasVerdes, alt: 'Áreas verdes y zonas de descanso' },
  { foto: IMG.alojamiento, alt: 'Alojamiento del Ecoparque' },
  { foto: IMG.aquaZumba, alt: 'Clase de aqua zumba en la piscina' },
  { foto: IMG.gimnasio, alt: 'Gimnasio EcoFit' },
  { foto: IMG.grupoPiscina, alt: 'Grupo disfrutando de la piscina' },
];

// ---------------- Testimonios ----------------
// Solo se muestran los que el parque entregue con permiso de quien los escribió.
// Mientras la lista esté vacía, la sección no aparece en el sitio.
interface Testimonio {
  nombre: string;
  texto: string;
  origen?: string; // por ejemplo: "Familia desde Zacapa", "Empresa"
}
export const TESTIMONIOS: Testimonio[] = [];

export const q = (n: number) => `Q${n.toLocaleString('es-GT')}`;

export const whatsappUrl = (mensaje: string) =>
  `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
