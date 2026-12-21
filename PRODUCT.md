# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Familias y grupos de amigos que planean una visita de un día o una escapada de fin de semana al Ecoparque Valle Escondido (Km. 141 ruta al Atlántico, Huité, Zacapa, Guatemala). Dos públicos por igual: visitantes del oriente del país (Zacapa, Chiquimula) que van por el día, y viajeros desde Ciudad de Guatemala que buscan un plan de fin de semana con hospedaje o camping. Llegan casi siempre desde el teléfono y quieren saber rápido: qué hay, cuánto cuesta, a qué hora abre, cómo llegar y cómo reservar.

## Product Purpose
Sitio oficial del parque. Reemplaza el sitio anterior (Squarespace) y la dependencia de Facebook como única fuente. Debe mostrar atracciones, tarifas 2026, hospedaje y camping, restaurante y el gimnasio EcoFit, y permitir comprar entradas, reservar y consultar por WhatsApp. Éxito: el visitante entiende el precio y el horario sin preguntar, y completa una compra o abre WhatsApp con el pedido ya escrito.

## Positioning
Aventura y descanso en un solo lugar: piscinas, go karts, gotcha y lanchitas, con hospedaje y camping dentro del parque y un gimnasio (EcoFit). Entrada accesible de Q35 para toda la familia. Sin mascota ni personaje: las protagonistas son las actividades y las fotos reales del parque.

## Operating Context
- Horario: todos los días, 9:30 a.m. a 6:00 p.m.
- Contacto principal: WhatsApp (3100 5151 por ahora; el número oficial está por confirmar, el sitio anterior mostraba 4149-9806).
- Reservas de hospedaje: anticipo del 50%, comprobante de pago y copia del DPI del titular. Check-in 3:00 p.m., check-out 12:00 m.
- Pagos: depósito o transferencia (Banrural y BI, cuentas publicadas con autorización del dueño) y tarjeta sin recargo mediante un enlace de pago por producto (los enlaces aún no se han entregado).
- Contenido editable en un solo archivo: `src/data.ts`.

## Capabilities and Constraints
- Sitio estático (Vite, React, TypeScript, Tailwind v4); se puede alojar en Vercel, GitHub Pages o Cloudflare Pages.
- Cada producto tiene `payUrl`. Si está vacío, el botón abre WhatsApp con el pedido y dice "Pedir por WhatsApp", nunca "Pagar en línea".
- Prohibido el ingreso de bebidas de cualquier tipo. Alimentos propios: recargo de Q15 por persona. Mascotas: solo raza pequeña y con correa, Q15.
- Por confirmar: WhatsApp oficial, Instagram, titular de las cuentas, fotos propias y video de portada. La afirmación "la única pista de asfalto del oriente" no está verificada y se retiró.

## Brand Commitments
Nombre: Ecoparque Valle Escondido. Tono cercano y claro, en español de Guatemala, con precios en quetzales. Verde bosque y naranja de aventura como colores de marca.

## Evidence on Hand
- Tarifario 2026 completo entregado por el dueño (`src/data.ts`).
- Fotos temporales tomadas del sitio anterior (hospedaje, piscinas, go karts, gotcha, lanchitas, EcoFit). No hay testimonios ni cifras de visitantes: no inventarlos.
- Video del parque en YouTube (https://youtu.be/ULxN46tGCrg), aún sin descargar; se subirá como `public/video/hero.mp4`.

## Product Principles
1. Precio y horario a la vista, sin buscarlos.
2. Las actividades reales del parque son las protagonistas, no una mascota ni imágenes genéricas.
3. Honestidad en cada botón: lo que dice es lo que hace.
4. Móvil primero: casi todos llegan desde el teléfono.
5. Nada inventado: solo datos que el dueño confirmó.

## Accessibility & Inclusion
Contraste mínimo 4.5:1 en texto de cuerpo, objetivos táctiles de al menos 44 px, enlace para saltar al contenido, foco visible y respeto a "reducir movimiento".
