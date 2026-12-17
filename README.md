# Ruta Motor — Truco y ajustes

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

## Publicación

Si se necesita ver el sitio en internet, abre Settings → Pages → Source → GitHub Actions. Luego abre Actions → Publicar Ruta Motor en Pages → Run workflow (rama main). Al terminar, verifica la página en https://andreszambrano10.github.io/ruta-motor/. La entrega de la rúbrica es el enlace del repositorio.

La compilación y pruebas también se ejecutan con GitHub Actions al subir cambios.
