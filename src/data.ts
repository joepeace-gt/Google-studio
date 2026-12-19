// ============================================================
// Datos del Ecoparque Valle Escondido — Tarifario 2026
// Todo lo editable del sitio vive en este archivo.
// ============================================================

export const INFO = {
  nombre: 'Ecoparque Valle Escondido',
  ubicacion: 'Km. 141 ruta al Atlántico, Huité, Zacapa, Guatemala',
  horario: 'Todos los días · 9:30 a.m. a 6:30 p.m.',
  // TODO: confirmar cuál es el WhatsApp oficial.
  // El sitio anterior mostraba (502) 4149-9806 y Facebook mostraba 3100 5151.
  whatsapp: '50231005151',
  telefonoVisible: '3100 5151',
  waze: 'https://waze.com/ul/hd48hyp4p9',
  maps: 'https://goo.gl/maps/fTUSyFKKqza1uzgH6',
  facebook: 'https://www.facebook.com/valleescondidohuite/',
  // TODO: poner el Instagram real del parque.
  instagram: '',
  checkIn: '3:00 p.m.',
  checkOut: '12:00 m.',
};

/** Video de portada. Colocar el archivo en public/video/hero.mp4 (y opcional hero.webm). */
export const VIDEO = {
  mp4: '/video/hero.mp4',
  webm: '/video/hero.webm',
  poster: '',
};

// Fotos provisionales tomadas del sitio actual del parque.
// Reemplazar por archivos propios en /public/img cuando estén listos.
const CDN = 'https://images.squarespace-cdn.com/content/v1/60d2fd23f1e6d703f31e8138';
export const IMG = {
  hero: `${CDN}/e8c5358d-2fd9-401d-a5c0-9cf10343cef6/H-70.jpeg`,
  piscinas: `${CDN}/7043b596-563f-4641-a17e-aa42a726f270/IMG_7354.JPG`,
  karts: `${CDN}/4a4b0672-df7c-4f4f-9fe9-98c1f31b65ab/3-karts-home-slide-mobile_933A7CBF-5056-A36A-08F88C2223BE9667-933a7b765056a36_933a84dd-5056-a36a-089c410467ea6e62.jpg`,
  gotcha: `${CDN}/d3d9a6ed-ca83-4cdd-b399-e92135a0ca43/H-25.jpg`,
  lanchitas: `${CDN}/0deea116-ffcf-4d6e-af84-a00c05e74047/IMG_7347.png`,
  areasVerdes: `${CDN}/229636ce-7dc4-4828-a2a8-087ac3735dae/2020-09-11+17.08.07.jpeg`,
  gimnasio: `${CDN}/5d8b33ee-b228-4cad-8c59-917bd8442df7/b3501a34-ecea-4a8b-9b92-8391ab310717.jpeg`,
  alojamiento: `${CDN}/c901673f-803d-48e4-9a2e-87ecd446767a/467179451_1064376712129181_7348164863965339944_n.jpg`,
  aquaZumba: `${CDN}/2db3696f-0497-4579-b0b1-e048f3e7424b/3.png`,
  grupoPiscina: `${CDN}/d6cc75be-aea2-4d25-8ac3-8796ebe52315/H-123.jpg`,
};

export interface Producto {
  id: string;
  nombre: string;
  precio: number; // quetzales
  etiquetaPrecio?: string; // texto extra junto al precio
  detalle: string[]; // viñetas "incluye"
  nota?: string;
  destacado?: string; // insignia
  /** Enlace de pago (Visa Link, etc.). Si está vacío, el botón abre WhatsApp con el pedido. */
  payUrl: string;
}

// ---------------- Experiencias (tarjetas con foto) ----------------
export interface Experiencia {
  id: string;
  titulo: string;
  texto: string;
  imagen: string;
  etiqueta: string;
}

export const EXPERIENCIAS: Experiencia[] = [
  { id: 'piscinas', titulo: 'Piscinas y toboganes', texto: 'Refréscate en medio de la naturaleza con áreas de descanso para toda la familia.', imagen: IMG.piscinas, etiqueta: 'Agua' },
  { id: 'karts', titulo: 'Go karts', texto: 'La única pista de asfalto del oriente, además de una pista de terracería.', imagen: IMG.karts, etiqueta: 'Velocidad' },
  { id: 'gotcha', titulo: 'Gotcha / Paintball', texto: 'Obstáculos naturales y artificiales para retos entre amigos y equipos.', imagen: IMG.gotcha, etiqueta: 'Aventura' },
  { id: 'lanchitas', titulo: 'Lanchitas', texto: 'Pasea y diviértete en medio de nuestra laguna natural.', imagen: IMG.lanchitas, etiqueta: 'Laguna' },
  { id: 'inflables', titulo: 'Inflables gigantes', texto: 'Diversión para los más pequeños de la casa.', imagen: IMG.grupoPiscina, etiqueta: 'Kids' },
  { id: 'verdes', titulo: 'Áreas verdes', texto: 'Zonas de descanso, sombra y churrasqueras para convivir.', imagen: IMG.areasVerdes, etiqueta: 'Naturaleza' },
  { id: 'aqua', titulo: 'Aqua zumba', texto: 'Ejercicio dentro de la piscina con instructora, en un entorno natural.', imagen: IMG.aquaZumba, etiqueta: 'Bienestar' },
  { id: 'ecofit', titulo: 'Gimnasio EcoFit', texto: 'Salud, deporte y recreación al aire libre en armonía con el entorno.', imagen: IMG.gimnasio, etiqueta: 'Fitness' },
];

// ---------------- Pasaportes: ingreso ----------------
export const INGRESOS: Producto[] = [
  {
    id: 'ingreso-adulto',
    nombre: 'Pasaporte Adulto',
    precio: 35,
    detalle: ['Acceso a piscinas', 'Áreas verdes y zonas de descanso'],
    destacado: 'Más popular',
    payUrl: '',
  },
  {
    id: 'ingreso-nino',
    nombre: 'Pasaporte Niños',
    precio: 35,
    etiquetaPrecio: '5 a 12 años',
    detalle: ['Acceso a piscinas', 'Áreas verdes y zonas de descanso'],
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
    detalle: ['Casco y equipo de seguridad'],
    payUrl: '',
  },
  {
    id: 'kart-asfalto',
    nombre: 'Go kart · Pista de asfalto',
    precio: 50,
    etiquetaPrecio: '4 min',
    detalle: ['Aprox. 13 a 17 vueltas', 'La única pista de asfalto del oriente'],
    destacado: 'Adrenalina pura',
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
    destacado: 'Mejor valor',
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
    destacado: 'Ideal para familias',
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
export interface PlanGym {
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
export const PAGOS = {
  anticipo: '50%',
  requisitos: ['Comprobante de pago', 'Copia del DPI del titular'],
  cuentas: [
    { banco: 'Banrural', numero: '3509015526' },
    { banco: 'Banco Industrial (BI)', numero: '1852032175' },
  ],
  // TODO: agregar nombre de la cuenta (titular) y tipo (monetaria / ahorro).
  tarjeta: 'Tarjeta de crédito / Visa Link, sin recargo.',
};

export const NORMAS = [
  'No se permite el ingreso de bebidas de ningún tipo, alcohólicas o no alcohólicas.',
  'Puedes ingresar tus alimentos con un recargo de Q15 por persona.',
  'Mascotas: solo raza pequeña y con correa, Q15.',
  'Uso obligatorio de traje de baño apropiado en las piscinas.',
  'Go karts y gotcha: sigue siempre las indicaciones del personal y usa el equipo de protección.',
  'Hospedaje: check-in 3:00 p.m. · check-out 12:00 m.',
];

export const FAQ = [
  { p: '¿Cuánto cuesta la entrada?', r: 'Q35 por persona, adultos y niños de 5 a 12 años. Incluye piscinas, áreas verdes y zonas de descanso.' },
  { p: '¿Cuál es el horario?', r: 'Abrimos todos los días de 9:30 a.m. a 6:30 p.m.' },
  { p: '¿Puedo llevar mi comida?', r: 'Sí, con un recargo de Q15 por persona (la entrada queda en Q50). Puedes traer tu churrasquera o alquilar una por Q35. No se permiten bebidas.' },
  { p: '¿Aceptan mascotas?', r: 'Sí, solo de raza pequeña y con correa, con un cargo de Q15.' },
  { p: '¿Cómo reservo hospedaje o camping?', r: 'Escríbenos por WhatsApp o usa el enlace de pago. Se confirma con el 50% de anticipo, comprobante de pago y copia del DPI del titular.' },
  { p: '¿Cómo puedo pagar?', r: 'Por transferencia o depósito (Banrural o BI) o con tarjeta mediante enlace de pago, sin recargo.' },
  { p: '¿Hacen eventos y team building?', r: 'Sí. Los go karts y el gotcha son ideales para equipos de trabajo. Cotiza por WhatsApp.' },
];

export const q = (n: number) => `Q${n.toLocaleString('es-GT')}`;

export const whatsappUrl = (mensaje: string) =>
  `https://wa.me/${INFO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
