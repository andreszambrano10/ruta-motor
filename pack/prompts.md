Prompt 01 · Identidad · Paleta, tipografias, forma y animacion

Tarea: Implementa la identidad visual exactamente segun brief.md:
siete colores, Montserrat e Inter mediante @font-face desde
pack/fuentes/, esquinas de 8px, borde de 1px, sombra suave, ancho
maximo 1200px y animacion sutil de 180-240ms. Datos: brief,
secciones 3, 4, 5 y 6. Pega estos archivos (version actual, con su
ruta): - src/styles/global.css -
src/components/ui/Contenedor.astro - src/datos/sitio.ts Devuelveme
completos: - src/styles/global.css (REEMPLAZA) -
src/components/ui/Contenedor.astro (REEMPLAZA) - src/datos/sitio.ts
(REEMPLAZA) Borrar: nada Terminado cuando: - Los siete tokens de
color usan exactamente los hex del brief. - Montserrat e Inter se cargan
con @font-face desde pack/fuentes/, sin inventar nombres de archivo;
si falta un nombre, pregunta. - Esquinas, borde, sombra y animacion
coinciden con el brief. - Se ve bien a 360, 768 y 1280 px, sin scroll
horizontal. - npm run verificar termina sin errores.

Prompt 02 · Marco · Datos del sitio, encabezado y paginas vacias

Tarea: Configura los datos del sitio, el menu completo y encabezado
fijo; crea una pagina vacia por cada pagina del mapa con su titulo de
pestana y elimina de Inicio las secciones de ejemplo indicadas.
Datos: brief, secciones 1, 7, 8 y 10. Pega estos archivos (version
actual, con su ruta): - src/datos/sitio.ts -
src/pages/index.astro - src/components/Encabezado.astro si existe el
logo Devuelveme completos: - src/datos/sitio.ts (REEMPLAZA) -
src/pages/index.astro (REEMPLAZA) - src/pages/catalogo.astro
(NUEVO) - src/pages/guia.astro (NUEVO) - src/pages/nosotros.astro
(NUEVO) - src/pages/contacto.astro (NUEVO) -
src/components/Encabezado.astro (REEMPLAZA, si hay logo) Borrar: -
src/components/inicio/Portada.astro -
src/components/inicio/Comprobacion.astro -
src/components/inicio/Pasos.astro Terminado cuando: - El menu
contiene Inicio, Catalogo, Guia, Nosotros y Contacto con las rutas del
brief. - El encabezado permanece fijo y el menu se despliega en
pantallas menores a 768px. - Cada pagina nueva tiene su titulo de
pestana exacto y queda vacia de secciones de contenido. -
npm run verificar termina sin errores.

Prompt 03 · Inicio · Portada

Tarea: Construye la seccion Portada de Inicio con los textos,
botones e imagen exactos del brief. Datos: brief, seccion 9, Pagina
Inicio, Seccion Portada. Pega estos archivos (version actual, con su
ruta): - src/pages/index.astro Devuelveme completos: -
src/components/inicio/Portada.astro (NUEVO) - src/pages/index.astro
(REEMPLAZA) Borrar: nada Disposicion: celular: encabezado,
bloque principal con titular y auto, tarjetas apiladas en una columna /
computadora: encabezado horizontal, hero ancho con texto a la izquierda
y auto a la derecha, despues tres tarjetas en fila. Referencia: 1a:
hero minimalista con imagen grande del modelo y pocos elementos de
texto; aplicar en Portada. Terminado cuando: - El titulo, texto y
etiqueta coinciden exactamente con el brief. - Los botones enlazan a
/catalogo y /guia. - La imagen usa
pack/imagenes/hero_ruta_motor.webp y texto alternativo descriptivo. -
Se ve bien a 360, 768 y 1280 px, sin scroll horizontal. -
npm run verificar termina sin errores.

Prompt 04 · Inicio · Explora por categoria

Tarea: Construye la seccion de categorias con sus tres elementos,
imagenes y boton segun el brief. Datos: brief, seccion 9, Pagina
Inicio, Seccion Explora por categoria. Pega estos archivos (version
actual, con su ruta): - src/pages/index.astro Devuelveme
completos: - src/components/inicio/ExploraPorCategoria.astro
(NUEVO) - src/pages/index.astro (REEMPLAZA) Borrar: nada
Disposicion: celular: titulo y texto, luego tres tarjetas apiladas /
computadora: titulo y texto arriba, tres tarjetas en una fila.
Referencia: 2a: catalogo dividido por familias de vehiculos con una
imagen por modelo; aplicar en Explora por categoria. Terminado
cuando: - Los textos de Deportivos, SUV y Electricos coinciden con el
brief. - Las tres imagenes usan los nombres exactos indicados en el
brief. - El boton “Ver todas las categorias” lleva a /catalogo. - Se
ve bien a 360, 768 y 1280 px, sin scroll horizontal. -
npm run verificar termina sin errores.

Prompt 05 · Inicio · Modelos destacados

Tarea: Construye las tres tarjetas de modelos destacados con los
textos, imagenes y enlaces definidos en el brief. Datos: brief,
seccion 9, Pagina Inicio, Seccion Modelos destacados. Pega estos
archivos (version actual, con su ruta): - src/pages/index.astro
Devuelveme completos: -
src/components/inicio/ModelosDestacados.astro (NUEVO) -
src/pages/index.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: tres tarjetas apiladas / computadora: tres tarjetas en fila.
Referencia: 1b: acciones claras junto a cada modelo, separando
explorar de consultar; aplicar en Modelos destacados. Terminado
cuando: - Los tres nombres y descripciones coinciden exactamente con
el brief. - Los botones apuntan a /catalogo#deportivos,
/catalogo#suv y /catalogo#electricos. - Las imagenes usan los
nombres exactos del brief y tienen alt. - Se ve bien a 360, 768 y 1280
px, sin scroll horizontal. - npm run verificar termina sin errores.

Prompt 06 · Inicio · Como elegir

Tarea: Construye la seccion Como elegir con el texto y el enlace del
brief. Datos: brief, seccion 9, Pagina Inicio, Seccion Como elegir.
Pega estos archivos (version actual, con su ruta): -
src/pages/index.astro Devuelveme completos: -
src/components/inicio/ComoElegir.astro (NUEVO) -
src/pages/index.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: bloque de texto y boton apilados / computadora: bloque de texto
con boton debajo, dentro de una seccion horizontal. Referencia:
ninguna Terminado cuando: - El titulo y el texto coinciden
exactamente con el brief. - “Leer la guia” enlaza a /guia. - No se
anaden imagenes ni textos que no esten en el brief. - Se ve bien a 360,
768 y 1280 px, sin scroll horizontal. - npm run verificar termina sin
errores.

Prompt 07 · Inicio · CTA final

Tarea: Construye la llamada final a explorar el catalogo con el
texto y boton del brief. Datos: brief, seccion 9, Pagina Inicio,
Seccion CTA final. Pega estos archivos (version actual, con su
ruta): - src/pages/index.astro Devuelveme completos: -
src/components/inicio/CtaFinal.astro (NUEVO) - src/pages/index.astro
(REEMPLAZA) Borrar: nada Disposicion: celular: texto y boton
apilados / computadora: texto y boton en un bloque horizontal.
Referencia: ninguna Terminado cuando: - El titulo y el texto
coinciden exactamente con el brief. - “Ver catalogo” enlaza a
/catalogo. - No se agregan elementos que no esten en el brief. - Se ve
bien a 360, 768 y 1280 px, sin scroll horizontal. - npm run verificar
termina sin errores.

Prompt 08 · Catalogo · Encabezado del catalogo

Tarea: Construye el encabezado de Catalogo con el titulo y texto del
brief. Datos: brief, seccion 9, Pagina Catalogo, Seccion Encabezado
del catalogo. Pega estos archivos (version actual, con su ruta): -
src/pages/catalogo.astro Devuelveme completos: -
src/components/catalogo/EncabezadoCatalogo.astro (NUEVO) -
src/pages/catalogo.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: titulo y texto apilados / computadora: encabezado ancho con
titulo y texto. Referencia: 2b: fotografia editorial amplia con
frases cortas; aplicar en cabeceras de pagina. Terminado cuando: -
El titulo y el texto coinciden exactamente con el brief. - No se agregan
imagenes porque el brief no asigna una a esta seccion. - La seccion
ocupa el ancho definido por el contenedor del sitio. - Se ve bien a 360,
768 y 1280 px, sin scroll horizontal. - npm run verificar termina sin
errores.

Prompt 09 · Catalogo · Filtros

Tarea: Construye los filtros y el estado de limpiar filtros; detente
y pregunta por el titulo o texto si son necesarios para implementarlos.
Datos: brief, seccion 9, Pagina Catalogo, Seccion Filtros. Pega
estos archivos (version actual, con su ruta): -
src/pages/catalogo.astro Devuelveme completos: -
src/components/catalogo/Filtros.astro (NUEVO) -
src/pages/catalogo.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: controles apilados / computadora: filtros en una fila encima de
la cuadricula. Referencia: 2a: catalogo dividido por familias de
vehiculos; aplicar a los filtros de categoria. Terminado cuando: -
Se muestran Categoria: Todas / Deportivos / SUV / Electricos y Orden:
Recomendados / Nombre A-Z. - “Limpiar filtros” restablece las
selecciones. - El titulo y texto de esta seccion permanecen POR DEFINIR
hasta que se decidan. - Se ve bien a 360, 768 y 1280 px, sin scroll
horizontal. - npm run verificar termina sin errores.

Prompt 10 · Catalogo · Cuadricula de vehiculos

Tarea: Construye la cuadricula de tres vehiculos con sus textos e
imagenes, sin inventar fichas ni datos tecnicos. Datos: brief,
seccion 9, Pagina Catalogo, Seccion Cuadricula de vehiculos. Pega
estos archivos (version actual, con su ruta): -
src/pages/catalogo.astro Devuelveme completos: -
src/components/catalogo/CuadriculaVehiculos.astro (NUEVO) -
src/pages/catalogo.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: tarjetas apiladas en una columna / computadora: cuadricula de
tres tarjetas por fila. Referencia: 1b y 2a: acciones claras por
modelo y catalogo organizado por familias; aplicar en la cuadricula.
Terminado cuando: - Las tarjetas contienen solo los tres vehiculos y
descripciones del brief. - Las imagenes usan los nombres exactos y
textos alternativos descriptivos. - “Consultar” enlaza a /contacto; la
ruta de “Ver detalles” queda POR DEFINIR y no se inventa. - Se ve bien a
360, 768 y 1280 px, sin scroll horizontal. - npm run verificar termina
sin errores.

Prompt 11 · Catalogo · Aviso de datos ilustrativos

Tarea: Construye el aviso con el texto exacto del brief. Datos:
brief, seccion 9, Pagina Catalogo, Seccion Aviso de datos ilustrativos.
Pega estos archivos (version actual, con su ruta): -
src/pages/catalogo.astro Devuelveme completos: -
src/components/catalogo/AvisoDatosIlustrativos.astro (NUEVO) -
src/pages/catalogo.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: aviso de texto en un bloque / computadora: aviso de texto en un
bloque a lo ancho del contenido. Referencia: ninguna Terminado
cuando: - El aviso reproduce exactamente el texto del brief. - No se
agregan promesas comerciales ni datos tecnicos. - El bloque es legible y
usa la paleta definida. - Se ve bien a 360, 768 y 1280 px, sin scroll
horizontal. - npm run verificar termina sin errores.

Prompt 12 · Catalogo · CTA de consulta

Tarea: Construye la llamada a consultar con el boton indicado y deja
el texto introductorio POR DEFINIR. Datos: brief, seccion 9, Pagina
Catalogo, Seccion CTA de consulta. Pega estos archivos (version
actual, con su ruta): - src/pages/catalogo.astro Devuelveme
completos: - src/components/catalogo/CtaConsulta.astro (NUEVO) -
src/pages/catalogo.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: texto y boton apilados / computadora: texto y boton en una
fila. Referencia: ninguna Terminado cuando: - “Escribir a Ruta
Motor” enlaza a /contacto. - El texto introductorio no se inventa. -
Se mantiene el contenido definido en el brief. - Se ve bien a 360, 768 y
1280 px, sin scroll horizontal. - npm run verificar termina sin
errores.

Prompt 13 · Guia · Encabezado de guia

Tarea: Construye el encabezado de Guia con el titulo y texto exactos
del brief. Datos: brief, seccion 9, Pagina Guia, Seccion Encabezado
de guia. Pega estos archivos (version actual, con su ruta): -
src/pages/guia.astro Devuelveme completos: -
src/components/guia/EncabezadoGuia.astro (NUEVO) -
src/pages/guia.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: titulo y texto apilados / computadora: encabezado ancho con
titulo y texto. Referencia: 2b: fotografia editorial amplia con
frases cortas; aplicar en cabeceras de pagina. Terminado cuando: -
El titulo y el texto coinciden exactamente con el brief. - No se anaden
imagenes no especificadas. - La pagina conserva el titulo de pestana
definido en el mapa. - Se ve bien a 360, 768 y 1280 px, sin scroll
horizontal. - npm run verificar termina sin errores.

Prompt 14 · Guia · Empieza por tu rutina

Tarea: Construye la lista de necesidades de uso, sin inventar texto
introductorio mientras este POR DEFINIR. Datos: brief, seccion 9,
Pagina Guia, Seccion Empieza por tu rutina. Pega estos archivos
(version actual, con su ruta): - src/pages/guia.astro Devuelveme
completos: - src/components/guia/EmpiezaPorTuRutina.astro (NUEVO) -
src/pages/guia.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: lista de opciones apiladas / computadora: opciones distribuidas
en bloques. Referencia: ninguna Terminado cuando: - Se muestran
Ciudad, Viajes frecuentes, Familia o carga e Interes en electrificacion
con sus descripciones exactas. - El texto introductorio permanece POR
DEFINIR. - No se agregan imagenes ni botones. - Se ve bien a 360, 768 y
1280 px, sin scroll horizontal. - npm run verificar termina sin
errores.

Prompt 15 · Guia · Conoce las categorias

Tarea: Construye los tres bloques de categorias con sus
descripciones exactas. Datos: brief, seccion 9, Pagina Guia, Seccion
Conoce las categorias. Pega estos archivos (version actual, con su
ruta): - src/pages/guia.astro Devuelveme completos: -
src/components/guia/ConoceLasCategorias.astro (NUEVO) -
src/pages/guia.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: tres elementos apilados / computadora: tres bloques en fila.
Referencia: ninguna Terminado cuando: - Se muestran Deportivo,
SUV y Electrico con sus descripciones exactas. - El texto introductorio
permanece POR DEFINIR. - No se anaden imagenes ni botones. - Se ve bien
a 360, 768 y 1280 px, sin scroll horizontal. - npm run verificar
termina sin errores.

Prompt 16 · Guia · Preguntas antes de decidir

Tarea: Construye la lista de preguntas y los dos botones con los
destinos del brief. Datos: brief, seccion 9, Pagina Guia, Seccion
Preguntas antes de decidir. Pega estos archivos (version actual, con
su ruta): - src/pages/guia.astro Devuelveme completos: -
src/components/guia/PreguntasAntesDeDecidir.astro (NUEVO) -
src/pages/guia.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: texto y botones apilados / computadora: texto ancho con botones
debajo. Referencia: ninguna Terminado cuando: - Todas las
preguntas aparecen con el texto exacto del brief. - “Explorar
categorias” enlaza a /catalogo y “Pedir orientacion” a /contacto. -
No se agregan respuestas no definidas. - Se ve bien a 360, 768 y 1280
px, sin scroll horizontal. - npm run verificar termina sin errores.

Prompt 17 · Nosotros · Presentacion

Tarea: Construye la presentacion de Nosotros con el titulo y texto
del brief. Datos: brief, seccion 9, Pagina Nosotros, Seccion
Presentacion. Pega estos archivos (version actual, con su ruta): -
src/pages/nosotros.astro Devuelveme completos: -
src/components/nosotros/Presentacion.astro (NUEVO) -
src/pages/nosotros.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: titulo y texto apilados / computadora: titulo y texto en un
bloque ancho. Referencia: 2b: fotografia editorial amplia con frases
cortas; aplicar en cabeceras de pagina. Terminado cuando: - El
titulo y el texto coinciden exactamente con el brief. - No se incorpora
una imagen mientras siga POR DEFINIR. - La pagina conserva su titulo de
pestana exacto. - Se ve bien a 360, 768 y 1280 px, sin scroll
horizontal. - npm run verificar termina sin errores.

Prompt 18 · Nosotros · Nuestros principios

Tarea: Construye los tres principios con sus descripciones exactas,
sin agregar texto introductorio. Datos: brief, seccion 9, Pagina
Nosotros, Seccion Nuestros principios. Pega estos archivos (version
actual, con su ruta): - src/pages/nosotros.astro Devuelveme
completos: - src/components/nosotros/NuestrosPrincipios.astro
(NUEVO) - src/pages/nosotros.astro (REEMPLAZA) Borrar: nada
Disposicion: celular: tres elementos apilados / computadora: tres
bloques en fila. Referencia: ninguna Terminado cuando: - Se
muestran Claridad, Criterio y Curiosidad con las descripciones
exactas. - El texto introductorio permanece POR DEFINIR. - No se agregan
imagenes ni botones. - Se ve bien a 360, 768 y 1280 px, sin scroll
horizontal. - npm run verificar termina sin errores.

Prompt 19 · Nosotros · Informacion responsable

Tarea: Construye el bloque de informacion responsable y el boton
hacia Catalogo. Datos: brief, seccion 9, Pagina Nosotros, Seccion
Informacion responsable. Pega estos archivos (version actual, con su
ruta): - src/pages/nosotros.astro Devuelveme completos: -
src/components/nosotros/InformacionResponsable.astro (NUEVO) -
src/pages/nosotros.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: texto y boton apilados / computadora: texto en bloque ancho y
boton debajo. Referencia: ninguna Terminado cuando: - El texto
coincide exactamente con el brief. - “Explorar el catalogo” enlaza a
/catalogo. - No se agregan declaraciones comerciales. - Se ve bien a
360, 768 y 1280 px, sin scroll horizontal. - npm run verificar termina
sin errores.

Prompt 20 · Contacto · Encabezado de contacto

Tarea: Construye el encabezado de Contacto con el titulo y texto
exactos. Datos: brief, seccion 9, Pagina Contacto, Seccion
Encabezado de contacto. Pega estos archivos (version actual, con su
ruta): - src/pages/contacto.astro Devuelveme completos: -
src/components/contacto/EncabezadoContacto.astro (NUEVO) -
src/pages/contacto.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: titulo y texto apilados / computadora: encabezado ancho con
titulo y texto. Referencia: ninguna Terminado cuando: - El
titulo y texto coinciden exactamente con el brief. - No se anaden
imagenes ni botones. - La pagina conserva el titulo de pestana exacto. -
Se ve bien a 360, 768 y 1280 px, sin scroll horizontal. -
npm run verificar termina sin errores.

Prompt 21 · Contacto · Formulario

Tarea: Construye los campos del formulario y su boton; no inventes
titulo ni texto introductorio y pregunta antes de implementar envio
real. Datos: brief, seccion 9, Pagina Contacto, Seccion Formulario.
Pega estos archivos (version actual, con su ruta): -
src/pages/contacto.astro Devuelveme completos: -
src/components/contacto/Formulario.astro (NUEVO) -
src/pages/contacto.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: campos apilados en una columna / computadora: formulario en
bloque centrado. Referencia: ninguna Terminado cuando: - Los
campos, opciones, casilla y boton coinciden con el brief. - El
formulario no afirma que envia datos realmente si no existe un servicio
conectado. - El titulo y texto permanecen POR DEFINIR. - Se ve bien a
360, 768 y 1280 px, sin scroll horizontal. - npm run verificar termina
sin errores.

Prompt 22 · Contacto · Contacto directo y redes

Tarea: Construye el bloque de correo y redes usando solo los enlaces
del brief, marcando los enlaces propuestos que requieren confirmacion.
Datos: brief, secciones 9 y 10. Pega estos archivos (version
actual, con su ruta): - src/pages/contacto.astro Devuelveme
completos: - src/components/contacto/ContactoDirectoYRedes.astro
(NUEVO) - src/pages/contacto.astro (REEMPLAZA) Borrar: nada
Disposicion: celular: correo y enlaces de redes apilados /
computadora: datos de contacto en un bloque. Referencia: ninguna
Terminado cuando: - El correo y los enlaces coinciden con el
brief. - El titulo y texto permanecen POR DEFINIR. - No se inventan
perfiles sociales ni se ocultan los enlaces pendientes de confirmar. -
Se ve bien a 360, 768 y 1280 px, sin scroll horizontal. -
npm run verificar termina sin errores.

Prompt 23 · Contacto · Preguntas frecuentes

Tarea: Construye las tres preguntas frecuentes con las respuestas
exactas del brief. Datos: brief, seccion 9, Pagina Contacto, Seccion
Preguntas frecuentes. Pega estos archivos (version actual, con su
ruta): - src/pages/contacto.astro Devuelveme completos: -
src/components/contacto/PreguntasFrecuentes.astro (NUEVO) -
src/pages/contacto.astro (REEMPLAZA) Borrar: nada Disposicion:
celular: preguntas y respuestas apiladas / computadora: lista de
preguntas y respuestas en un bloque ancho. Referencia: ninguna
Terminado cuando: - Aparecen las tres preguntas y respuestas
exactas. - No se agregan preguntas ni respuestas nuevas. - El contenido
es legible en ambas disposiciones. - Se ve bien a 360, 768 y 1280 px,
sin scroll horizontal. - npm run verificar termina sin errores.

Prompt 24 · Revision final · Todas las paginas

Tarea: Revisa cada pagina a 360, 768 y 1280 px y corrige solo
errores comprobables de responsive, accesibilidad y enlaces, sin cambiar
decisiones ni contenido del brief. Datos: brief completo,
especialmente secciones 3 a 10. Pega estos archivos (version actual,
con su ruta): - src/pages/index.astro y todos los componentes de
src/components/inicio/ - src/pages/catalogo.astro y todos los
componentes de src/components/catalogo/ - src/pages/guia.astro y
todos los componentes de src/components/guia/ -
src/pages/nosotros.astro y todos los componentes de
src/components/nosotros/ - src/pages/contacto.astro y todos los
componentes de src/components/contacto/ - src/styles/global.css -
src/components/ui/Contenedor.astro -
src/components/Encabezado.astro - src/datos/sitio.ts Devuelveme
completos: solo los archivos que necesiten correcciones, cada uno con
su ruta y marcado (REEMPLAZA). Si no hay errores, devuelve “sin
cambios”. Borrar: nada Terminado cuando: - Cada pagina funciona
a 360, 768 y 1280 px, sin scroll horizontal. - Todas las imagenes tienen
alt descriptivo y todos los enlaces y botones tienen destino o accion
valida. - Solo se corrigen errores; no se reescriben textos ni se
cambian colores, fuentes, secciones o decisiones. - npm run verificar
termina sin errores.

