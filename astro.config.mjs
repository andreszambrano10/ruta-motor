import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { writeFile } from 'node:fs/promises';

// SITE_URL permite especificar un dominio de producción explícitamente.
// Cloudflare expone CF_PAGES_URL incluso en builds de despliegues individuales;
// se elimina el identificador del despliegue para obtener el dominio estable.
const cloudflareURL = process.env.CF_PAGES_URL ? new URL(process.env.CF_PAGES_URL) : undefined;
const cloudflareSite = cloudflareURL?.hostname.endsWith('.pages.dev')
  ? `https://${cloudflareURL.hostname.split('.').slice(-3).join('.')}/`
  : cloudflareURL?.href;

const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/');
const githubSite = owner && repository
  ? `https://${owner.toLowerCase()}.github.io/${repository.toLowerCase() === owner.toLowerCase() + '.github.io' ? '' : repository + '/'}`
  : undefined;

// El nombre provisional local se sustituye automáticamente al desplegar en Cloudflare.
// Si se usa un dominio propio, define SITE_URL en las variables del proyecto.
const publicURL = new URL(process.env.SITE_URL || cloudflareSite || githubSite || 'https://ruta-motor.pages.dev/');
const base = publicURL.pathname.endsWith('/') ? publicURL.pathname : publicURL.pathname + '/';
const siteRoot = new URL(base, publicURL.origin);
const sitemapURL = new URL('sitemap-index.xml', siteRoot).href;

export default defineConfig({
  output: 'static',
  site: publicURL.origin,
  base,
  integrations: [
    sitemap({
      filter: (page) => !/\/404(?:\.html)?\/?$/.test(new URL(page).pathname),
    }),
    // public/robots.txt contiene el ejemplo local. La compilación sustituye
    // su dominio por el mismo dominio de producción que usa el sitemap.
    {
      name: 'robots-produccion',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await writeFile(new URL('robots.txt', dir),
            `User-agent: *\nAllow: /\n\nSitemap: ${sitemapURL}\n`);
        },
      },
    },
  ],
});
