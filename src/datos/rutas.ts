// Conserva las rutas tanto en localhost como en un subdirectorio de GitHub Pages.
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const ruta = (path: string) => `${base}${path}`;
