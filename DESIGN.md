---
name: Ecoparque Valle Escondido
description: Sitio oficial de un ecoparque de aventura y descanso en Huité, Zacapa. Verde bosque, naranja de aventura, fotos reales.
colors:
  bosque: "#0f3d2e"
  bosque-claro: "#1c5a44"
  suave: "#3f5f54"
  aventura: "#f28a1e"
  aventura-texto: "#a84f00"
  laguna: "#0e8fa1"
  crema: "#fbf8f1"
  blanco: "#ffffff"
typography:
  display:
    fontFamily: "Lilita One, Lilita Respaldo, Arial Rounded MT Bold, Arial, sans-serif"
    fontWeight: 400
    letterSpacing: "0.01em"
  body:
    fontFamily: "Lexend Deca, Lexend Respaldo, Arial, Helvetica, sans-serif"
    fontWeight: 400
rounded:
  focus: "6px"
  card: "16px"
  pill: "9999px"
spacing:
  section: "80px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.aventura}"
    textColor: "{colors.bosque}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  button-dark:
    backgroundColor: "{colors.bosque}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
    height: "48px"
  product-card:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.bosque}"
    rounded: "{rounded.card}"
    padding: "24px"
---

# Design System: Ecoparque Valle Escondido

## Overview
**Creative North Star: "El día de aventura, sin letra chica"**

El sitio se siente como llegar al parque un sábado: verde y agua, colores directos y todo a la vista. Los precios, el horario y los botones se leen al primer vistazo, sin trucos. Las protagonistas son las actividades y las fotos reales del parque; no hay mascota ni ilustraciones de relleno.

Rechazos confirmados: sin mascota o personaje como objeto central; sin etiquetas pequeñas sobre los títulos; sin emojis como iconos; sin cuadrículas de tarjetas idénticas; sin insignias de "más popular" que el dueño no haya respaldado.

Las fuentes "Lilita Respaldo" y "Lexend Respaldo" no son parte de la marca: son Arial ajustada a las medidas de cada fuente real, para que el texto no se mueva mientras cargan. El radio de 6 px es solo para el anillo de foco del teclado.

**Key Characteristics:**
- Verde bosque como base, naranja solo para la acción.
- Títulos en una tipografía redonda y juguetona; texto en una sans clara.
- Esquinas redondeadas y botones en forma de píldora.
- Fotos a sangre en la portada y en las atracciones.
- Una sola animación de entrada; el resto del movimiento es discreto.

## Colors
Paleta de bosque y agua con un solo naranja de acción.

### Primary
- **Bosque** (#0f3d2e): fondo del encabezado, del pie y de las secciones oscuras; texto principal sobre fondos claros.
- **Aventura** (#f28a1e): relleno de los botones principales. El texto encima es siempre Bosque (4,7:1).

### Secondary
- **Bosque claro** (#1c5a44): fondos de apoyo en secciones oscuras y la barra de desplazamiento.
- **Laguna** (#0e8fa1): acento de agua, reservado para detalles puntuales.

### Neutral
- **Crema** (#fbf8f1): fondo de página.
- **Suave** (#3f5f54): texto secundario (7:1 sobre blanco).
- **Aventura texto** (#a84f00): naranja para texto sobre fondo claro, como precios (5,5:1).

### Named Rules
**La regla del naranja.** El naranja de relleno (#f28a1e) nunca lleva texto blanco. Sobre fondo claro, los precios usan Aventura texto (#a84f00).
**La regla del botón honesto.** Un botón naranja solo aparece si hace lo que dice; el texto indica si abre WhatsApp o paga en línea.

## Typography
**Display:** Lilita One, con Arial Rounded MT Bold como respaldo. Carácter redondo y amistoso.
**Body:** Lexend Deca, con Arial como respaldo. Muy legible en pantallas pequeñas.

### Hierarchy
- **Display** (400, grande, interlineado ajustado, `text-wrap: balance`): título de la portada y de cada sección.
- **Title** (Lilita One, 24 a 30 px): nombres de atracciones, productos y bloques.
- **Body** (Lexend Deca 400, 16 a 18 px, `text-wrap: pretty`): descripciones y listas.
- **Label** (Lexend Deca 600): botones y precios, con cifras tabulares (`.nums`).

## Layout
Contenedor centrado de 72 rem (1152 px) con 16 px de margen lateral. Secciones con 80 px de espacio vertical. Los títulos de sección van a la izquierda con una frase de apoyo a la derecha. Las atracciones usan una cuadrícula asimétrica (bento); el hospedaje, una foto fija con filas. En móvil, una barra inferior fija ofrece "Cómo llegar" y "WhatsApp". Las anclas llevan `scroll-margin-top: 4rem` por el encabezado fijo.

## Elevation & Depth
Casi plano. Las tarjetas de producto usan una sola sombra suave; el resto se separa con color de fondo y líneas finas.

**Shadow Vocabulary:** `0 8px 25px rgba(15,61,46,0.08)` en las tarjetas de producto.

## Shapes
Tarjetas con radio de 16 px y botones en píldora. Las fotos de la portada van sin marco; las demás tienen esquinas redondeadas.

## Components

### Buttons
Cercanos y táctiles: píldora de 48 px de alto mínimo, relleno naranja con texto Bosque, o relleno Bosque con texto blanco. Al presionar se hunden a 0,97. Foco visible con anillo.

### Cards
Tarjeta de producto blanca con radio de 16 px, precio grande en Aventura texto, lista con marcas de verificación y un botón al pie. Las atracciones son fotos con degradado oscuro y texto blanco encima.

### Navigation
Encabezado fijo en Bosque con cinco enlaces y un botón de WhatsApp. En móvil, menú con botón de 44 px que cierra con Escape.

### Accordion
Preguntas frecuentes con filas de al menos 56 px y apertura animada por altura de fila.

## Do's and Don'ts
### Do
- Mostrar precio y horario sin buscarlos.
- Usar fotos reales de las atracciones del parque.
- Escribir en el botón lo que realmente hace.
- Mantener objetivos táctiles de 44 px o más.
- Respetar `prefers-reduced-motion`.

### Don't
- No poner texto blanco sobre el naranja de relleno.
- No usar mascota, emojis como iconos ni etiquetas sobre los títulos.
- No inventar reglas, insignias, cifras ni testimonios.
- No animar propiedades de diseño ni usar `transition: all`. Única excepción: el acordeón de preguntas frecuentes (`.acc`) anima la altura de fila, en 220 ms.
- No poner efectos de hover en pantallas táctiles.
