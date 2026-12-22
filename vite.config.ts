import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig, type Plugin} from 'vite';

/**
 * Dirección pública del sitio: las vistas previas de enlaces exigen una URL completa para la foto.
 * En Vercel se toma sola (dominio propio en producción, dirección de la rama en vista previa).
 */
const enProduccion = process.env.VERCEL_ENV === 'production';
const enVercel = enProduccion ? process.env.VERCEL_PROJECT_PRODUCTION_URL : process.env.VERCEL_BRANCH_URL;
const SITIO = `https://${enVercel || 'www.valleescondidozacapa.com'}`;

/** Completa la URL en index.html. Canonical y sitemap solo en producción, para no indexar vistas previas. */
const seo = (): Plugin => ({
  name: 'seo',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => ({
      html: html.replaceAll('%SITIO%', SITIO),
      tags: enProduccion ? [{tag: 'link', attrs: {rel: 'canonical', href: `${SITIO}/`}, injectTo: 'head' as const}] : [],
    }),
  },
  generateBundle() {
    if (!enProduccion) return;
    this.emitFile({type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`});
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITIO}/</loc></url></urlset>\n`,
    });
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seo()],
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
