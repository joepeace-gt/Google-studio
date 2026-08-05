import { Attraction } from './types';

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'go-karts',
    title: 'Go-Karts',
    description: 'Challenge your friends on our professional track. High-speed racing circuits...',
    detailedDescription: 'Sensa la velocidad extrema e interactúa con un circuito diseñado con especificaciones internacionales. Con curvas cerradas, rectas de ritmo rápido y seguridad reforzada por barreras de impacto inteligentes. Nuestros Karts cuentan con motores de alta respuesta para garantizar una competencia sin precedentes en medio de montañas magníficas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3V2qzobKzpwF6jtG_sonSJ5LM_pt2QTb-gqYl5cdkhFvepNln5TQ4S5UHisiy_OI2o1jRjlhjE2TKgkqICaZkThpBsRAbtf6DeqvLjyiVmfYq_X1FVMrglI5nbwYQe1-YE6pT9_nHebnFqjq_y0dSNb9__-SndNzzyndeyWyOvUtsdzpSrbvcdQi0gc1dCEW2cjqoClRlELxM66cwBv-tUhfTw_3ddYQfZGzWPqUzIssCfe_HXFcgSgI7Unbo3pEja1rQPa2L5oM',
    category: 'High Octane',
    price: 350, // in Mexican pesos or local currency, let's keep simple numerical format
    duration: '20 Mins',
    difficulty: 'Medium',
    safetyRules: [
      'Uso obligatorio de casco homologado proporcionado por el parque.',
      'Estatura mínima de 1.40 metros para conducir.',
      'Prendas sueltas o cabello largo deben estar completamente atados.',
      'Prohibido chocar intencionalmente contra las barreras u otros vehículos.'
    ]
  },
  {
    id: 'gotcha',
    title: 'Gotcha',
    description: 'Tactical paintball arenas for team battles. Strategize, hide, and conquer...',
    detailedDescription: 'Reúne a tu equipo y pon en práctica tus mejores instintos tácticos. Nuestro campo de Gotcha está inmerso en una topografía boscosa real, ofreciendo trincheras naturales, búnkeres de madera, puentes y áreas para flanquear. Una experiencia emocionante donde el sigilo, la comunicación y una puntería limpia definen al vencedor.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfxMc2GtsBJ1Vy2xYRQM_OPCizDPJmjAjOx1t_fBa1rv0a_6mbKFnoTc9XX46_OZ_hFBh6peR9TawgVoxgpfkdrUcrSvvIEFwEReVFaf41PxcFNsM9veT_PEE2IFk6a__n-q1ftCJmxMjkxF4mpMkYIM5provmH0-8mTpdfgMvnrgfP8ebyjlgslQE4dOBn-Yto5hd3xJUEIQSGm3UXuy7NbkPjmItlN3axpAU1_YiLbj7bTNZPC1gTQIPJ6Zo33rOXoUgHEJtSDw',
    category: 'Tactical',
    price: 250,
    duration: '45 Mins',
    difficulty: 'Hard',
    safetyRules: [
      'Prohibido quitarse la máscara de protección dentro del campo de batalla.',
      'Seguro del marcador activado en zonas de descanso y fuera del campo.',
      'No disparar a objetivos a menos de 5 metros de distancia.',
      'Seguir estrictamente las órdenes del réferi a cargo.'
    ]
  },
  {
    id: 'pools',
    title: 'Pools',
    description: 'Relaxing natural pools to unwind after the action. Pure spring water experiences.',
    detailedDescription: 'El balance ideal para la adrenalina. Sumérgete en nuestras piscinas de agua de manantial cristalina y de flujo continuo, alimentadas directamente por los acuíferos naturales de la montaña de Valle Escondido. Con un diseño arquitectónico que se funde pacíficamente con el follaje del bosque, es el oasis definitivo para recargar energías.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnVr95xssbb5E0mPubdY2IP5MYeZSDG-KTfChfEVBZucqVcRF3hWwXgnyGinGx2l9aT_HimmJThJh48eUmQ_76_JxxtCSdkNdOCEByOsc_ObGm5z4sg5Eo8LfG5mqCndSO00ad9W9SsU_8MNNMKNkeZUVbkJJLyh2SOGZNNVJokefgjDUX232cGPZrwZH-gCkUBss-CsWs-wouFHv95DM4SBrdtStj78hekO7HKsQS8bu6vp1O2by-Ta1bxyaumUq_9WtjwsCU2V4',
    category: 'Relax',
    price: 180,
    duration: 'Sin límite',
    difficulty: 'Easy',
    safetyRules: [
      'Uso obligatorio de traje de baño apropiado.',
      'Ducharse antes de ingresar al área de piscinas.',
      'Se prohíben clavados arriesgados o correr en las orillas húmedas.',
      'Menores de 12 años deben ser supervisados constantemente por un adulto.'
    ]
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    attractionId: 'go-karts',
    author: 'Sebastián Méndez',
    rating: 5,
    comment: 'Los Go-Karts superaron mis expectativas. La pista tiene curvas retadoras y los karts responden directo al acelerador. ¡Repetiré seguro!',
    date: '2026-05-15'
  },
  {
    id: 'rev-2',
    attractionId: 'gotcha',
    author: 'Mariana de la Garza',
    rating: 4,
    comment: 'Excelente dinámica en el bosque de gotcha. Se siente muy táctico gracias a la cantidad de obstáculos de camuflaje y trincheras.',
    date: '2026-06-01'
  },
  {
    id: 'rev-3',
    attractionId: 'pools',
    author: 'Emilio Herrera',
    rating: 5,
    comment: 'El lugar perfecto después de toda la agitación. El agua de manantial está deliciosa, fresca pero revitalizante. Altamente relajante.',
    date: '2026-06-03'
  }
];
