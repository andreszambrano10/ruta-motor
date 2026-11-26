import { defineConfig } from 'astro/config';

// GitHub Actions proporciona el propietario y repositorio automáticamente.
// SITE_URL permite usar otro dominio público si el proyecto se aloja fuera de Pages.
const [owner, repository] = (process.env.GITHUB_REPOSITORY || '').split('/');
const pagesURL = owner && repository
  ? `https://${owner.toLowerCase()}.github.io/${repository.toLowerCase() === owner.toLowerCase() + '.github.io' ? '' : repository + '/'}`
  : undefined;
const publicURL = process.env.SITE_URL || pagesURL;
const url = publicURL ? new URL(publicURL) : undefined;

export default defineConfig({
  output: 'static',
  site: url?.origin,
  base: url?.pathname || '/',
});
