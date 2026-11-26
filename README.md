# Ruta Motor — TC1 Complementos

Proyecto académico de catálogo automotor realizado con Astro. Conserva las cinco páginas, el logotipo y las fotografías del P2.

## Complementos solicitados

| Criterio | Implementación |
| --- | --- |
| Repositorio limpio | `.gitignore` excluye `node_modules/`, `dist/` y `.astro/`. |
| Historial | Dos commits locales: P2 (sitio con imágenes) y TC1 (complementos). |
| Favicon | `public/favicon.png` y `public/favicon.ico`, enlazados desde el head común. |
| Ícono para Google | PNG cuadrado de 192 × 192 px (4 × 48). |
| Open Graph | Título, descripción, URL absoluta, imagen de 1200 × 630 px y sus dimensiones; en las cinco páginas. |
| Compilación | `npm run verificar` ejecuta Astro Check y Astro Build. El workflow de GitHub Actions verifica cada push. |

## Ejecutar localmente

```sh
npm ci
npm run verificar
npm run dev
```

## Subir a GitHub

Descomprime el ZIP completo (incluye la carpeta oculta `.git`; no debes ejecutar `git init`). Crea un repositorio público vacío llamado `ruta-motor` en tu cuenta, sin README, licencia ni .gitignore iniciales. Abre la carpeta que contiene package.json en VS Code:

```sh
git log --oneline
git remote add origin https://github.com/TU-USUARIO/ruta-motor.git
git push -u origin main
```

Reemplaza TU-USUARIO por el usuario real de GitHub y completa la autenticación si Git te la solicita. Entrega en Canvas el enlace de ese repositorio público, no el ZIP.

## Publicar el sitio (opcional; recomendado para Open Graph)

En GitHub abre Settings → Pages → Source → GitHub Actions.
En Actions elige «Publicar Ruta Motor en Pages» → Run workflow. El sitio se publicará en `https://TU-USUARIO.github.io/ruta-motor/`: GitHub Actions determina automáticamente la URL y el subdirectorio desde GITHUB_REPOSITORY. Para otro dominio, establece SITE_URL con su URL pública completa antes de compilar. No se requiere editar las rutas manualmente.

El formulario de contacto es una demostración del proyecto P2, sin servicio de envío conectado.
