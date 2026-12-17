# Ruta Motor — E2 · Publicado + SEO

Proyecto académico de catálogo automotor construido con Astro. Conserva el sitio del P2, las fotografías, la marca y los complementos del TC1.

## Truco: Encuentra tu próxima ruta

En la página Inicio, debajo de la portada, responde las tres preguntas del selector y pulsa **Descubrir mi auto**. La recomendación cambia según el uso, la prioridad y el acceso a recarga: deportivos, SUV o eléctricos. Incluye explicación, acceso a la ficha y al catálogo filtrado; se puede restablecer para probar cada combinación.

## Ajustes del plan original

El plan se conserva en `pack/Plan_Web_Ruta_Motor.pdf`.

| Apartado | Cambio aplicado |
| --- | --- |
| Inicio | Categorías enlazadas al filtro correcto y modelos destacados conectados a fichas reales. |
| Catálogo | Búsqueda sin distinción de tildes, categoría, orden alfabético, contador, estado vacío, limpieza, etiquetas y tres fichas de detalle. Consulta con categoría preseleccionada. |
| Guía | Sección sobre combustión, híbridos y eléctricos. |
| Nosotros | Acceso directo al catálogo y aviso editorial. |
| Contacto | Formulario validado, preparación de consulta para copiar o descargar, preguntas frecuentes desplegables. No simula envío a un servidor. |
| Navegación | Menú móvil con cierre, CTA de catálogo y página de privacidad; se conservan las rutas con el subdirectorio de GitHub Pages. |
| Complementos | Favicon, icono cuadrado 192 × 192 y Open Graph 1200 × 630 preservados. |

El proyecto es ficticio: el correo y las cuentas sociales del plan no están confirmados, por lo que no se presentan como canales activos. Las referencias visuales del plan se conservan como esquemas originales. Las fichas son editoriales; no afirman disponibilidad comercial ni datos de modelos sin verificar.

## Ver y comprobar el proyecto (Windows, PowerShell)

Descomprime el ZIP entero, abre en VS Code la carpeta interior `ruta-motor` donde está `package.json`. En Terminal → Nueva terminal, ejecuta:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run verificar
npm.cmd run dev
```

Abre la dirección Local que sale en la terminal. No cierres la terminal mientras quieras ver la página. Para las pruebas usa Node.js 22 o posterior.

## Subir al repositorio existente

La carpeta incluye el historial Git y el remoto del repositorio existente. No ejecutes git init ni crees un repositorio nuevo.

```powershell
git log --oneline -4
git remote -v
git push -u origin main
```

Si Git informa que hay nuevos commits remotos, detente y revisa el historial antes de integrar cambios. No uses push --force.

Repositorio: https://github.com/andreszambrano10/ruta-motor

## Publicación en Cloudflare Pages (E2)

La E2 exige Cloudflare Pages, no solamente GitHub Pages. Las cabeceras de seguridad de `public/_headers` se aplican durante la publicación en Cloudflare.

1. Sube primero los commits de este ZIP al repositorio existente (véase arriba).
2. Entra a https://dash.cloudflare.com/ e inicia sesión en tu propia cuenta.
3. Workers & Pages → Create application → Continue to Pages / Get started → Import an existing Git repository.
4. Conecta GitHub y selecciona únicamente `andreszambrano10/ruta-motor`. Si ya existe un proyecto de Pages, usa ese mismo.
5. Nombre del proyecto: `ruta-motor` (si está disponible). Configuración:
   - Production branch: `main`
   - Framework preset: Astro, o None con los siguientes valores.
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: dejar vacío.
   - Variable de entorno `NODE_VERSION`: `22` si es necesario.
6. Pulsa Save and Deploy. Espera el estado Success. Copia la dirección **de producción** que termine en `.pages.dev` (no la dirección con el hash de un despliegue).

El proyecto detecta la URL de producción a partir de CF_PAGES_URL, incluso si el nombre de Pages no coincide con el repositorio. Para un dominio personalizado, define SITE_URL con la URL de producción completa. El nombre ruta-motor.pages.dev en el entorno local es provisional: no implica que el sitio ya esté publicado.

## SEO

- Nueve páginas indexables con título, descripción y canonical independientes; un H1, idioma español y Open Graph conservado.
- El sitemap se construye mediante @astrojs/sitemap. La página 404 tiene noindex y queda excluida.
- `robots.txt` contiene la dirección del sitemap de producción al compilar.
- `public/_headers` contiene las cinco cabeceras del manual y una política CSP; comprobarlas en la web desplegada.
- JSON-LD de la marca con nombre, URL y logo; no se inventan redes ni correo.

Abre las siguientes rutas en tu dominio real de Pages: `/sitemap-index.xml`, `/sitemap-0.xml`, `/robots.txt`, `/cualquier-cosa` (404). Comprueba cabeceras en https://securityheaders.com/ marcando Hide results. La nota A se debe verificar en el dominio público, no se puede garantizar solo con la compilación.

## Search Console y entrega E2

1. En https://search.google.com/search-console elige Añadir propiedad → Prefijo de URL y pega la dirección real de Pages.
2. Elige Etiqueta HTML. Copia únicamente el valor de content (el código de verificación).
3. En Cloudflare, abre el proyecto Pages → Settings → Variables and Secrets → Production. Crea la variable de texto `PUBLIC_GOOGLE_SITE_VERIFICATION` cuyo valor sea tu código. Guarda.
4. En Deployments, vuelve a ejecutar el despliegue de producción del último commit (Retry deployment). Si no aparece esa opción, ejecuta un commit vacío en tu copia local y súbelo con:
   ```powershell
   git commit --allow-empty -m "Verificación de Search Console"
   git push origin main
   ```
   La etiqueta aparecerá en el head automáticamente al compilar. No elimines la variable después de verificar.
5. Vuelve a Search Console y pulsa Verificar. Captura 1: confirmación de propiedad verificada.
6. Ve a Sitemaps, añade `sitemap-index.xml` y pulsa Enviar. Captura 2: tabla con sitemap enviado.
7. Abre Inspección de URLs, pega la página de inicio publicada y pulsa Solicitar indexación. Captura 3: solicitud confirmada o aviso de cuota superada (el profesor acepta ambos).
8. Arma un PDF llamado `e2.pdf` con el enlace real de Cloudflare Pages y esas tres capturas auténticas. El profesor no exige que Google ya haya indexado el sitio.

No hay token de verificación ficticio ni se han incluido capturas simuladas. Los pasos de publicación y Search Console se completan desde tus cuentas.

Documentación: https://developers.cloudflare.com/pages/get-started/git-integration/ y https://support.google.com/webmasters/answer/9008080
