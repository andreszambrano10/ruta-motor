> Estudiante: este archivo organiza el plan aprobado de Ruta Motor.
> Revisa los campos POR DEFINIR antes de construir.
> 
> Agente: este brief es la unica fuente de decisiones de diseno y
> contenido. No inventes datos ni completes campos POR DEFINIR.

1. Marca

────────

Campo                               Decision

────────

Nombre de la marca                  Ruta Motor

Tipo                                ficticia

Que hace, en una frase              presenta y organiza informacion de
automoviles —deportivos, SUV y
electricos— para jovenes adultos
y personas que estan investigando
que tipo de vehiculo se adapta a
sus necesidades, con una
experiencia visual clara y facil de
recorrer.

Para quien es (publico)             Personas que comparan estilos de
vehiculo antes de pedir
informacion; entusiastas del diseno
automotor; usuarios que navegan
principalmente desde el celular.

Personalidad (3 adjetivos)          moderna, confiable, dinamica

Eslogan                             Tu proxima ruta empieza aqui.

Descripcion para Google (max. 155   Ruta Motor reune deportivos, SUV y caracteres)                         autos electricos en una vitrina clara y moderna. Explora modelos, compara caracteristicas y encuentra tu proxima ruta.

2. Referencias

────────

Ref               Sitio                                                 Detalle que       Donde se aplica
tomamos

────────

1a                Tesla - https://www.tesla.com/                        Hero minimalista  Inicio, portada /
con una imagen    Hero: titular,
grande del modelo frase y boton
y pocos elementos “Ver catalogo”.
de texto.

1b                Tesla - https://www.tesla.com/                        Acciones claras   Tarjetas del
junto a cada      catalogo con
modelo, separando botones “Ver
explorar de pedir detalles” y
u ordenar.        “Consultar”.

2a                Porsche Ecuador -                                     Catalogo dividido Inicio, “Explora
https://www.porsche.com/latin-america-es/ecuador/   por familias de   por categoria”, y
vehiculos con una filtros de
imagen por        categoria en
modelo.           Catalogo.

2b                Porsche Ecuador -                                     Fotografia        Cabeceras de https://www.porsche.com/latin-america-es/ecuador/   editorial amplia  pagina y seccion con frases        “Nuestra idea”. cortas.

Nota: el PDF contiene recreaciones esquematicas de las referencias, no
capturas literales de los sitios originales. Si el docente exige
capturas reales, deben sustituirse.

3. Paleta de color

────────

Token                   Hex                     Para que se usa

────────

fondo                 #101820               Fondo de toda la pagina

superficie            #1C2733               Tarjetas, paneles y
bloques destacados

texto                 #F4F6F8               Texto principal

texto-suave           #B8C2CC               Texto secundario,
ayudas y metadatos

borde                 #344454               Divisores, contornos y
limites de tarjetas

marca                 #B91C2C               Botones principales,
enlaces destacados y
acentos

marca-contraste       #FFFFFF               Texto sobre botones y superficies de color marca

Contraste WCAG estimado: - Texto sobre fondo: aproximadamente 16:1. -
Texto sobre superficie: aproximadamente 13:1. - Texto-suave sobre fondo:
aproximadamente 9:1. - Marca-contraste sobre marca: aproximadamente 6:1.
Todos cumplen el objetivo de 4.5:1 segun los valores estimados del plan.
Confirmar en WebAIM antes de aprobar la implementacion.

4. Tipografias

Archivos en pack/fuentes/. Los nombres exactos de archivo no aparecen
en el plan, por lo que quedan POR DEFINIR hasta descargar los archivos.

Uso       Nombre de la fuente   Archivo(s) en pack/fuentes/   Grosores

────────

Titulos   Montserrat            POR DEFINIR                     600 Semibold y 700 Bold
Texto     Inter                 POR DEFINIR                     400 Regular, 500 Medium y 600 Semibold

Origen: - Montserrat: https://fonts.google.com/specimen/Montserrat -
Inter: https://fonts.google.com/specimen/Inter

Licencia indicada en el plan: SIL Open Font License.

5. Forma

────────

Decision                Opciones                         Decision

────────

Esquinas (radio)      0px recto · 4px · 8px ·    8px
16px · 9999px pillora

Grosor de borde         0px sin borde · 1px · 2px  1px
· 3px

Sombra                  none · suave                   suave
0 4px 12px rgb(0 0 0 / 0.12) · 0 4px 12px rgb(0 0 0 / 0.12)
dura
4px 4px 0 0 <hex de borde>

Ancho maximo del        max-w-3xl estrecho ·           max-w-7xl (maximo 1200 px contenido               max-w-5xl medio · max-w-7xl  centrado) ancho

La sombra suave solo se usa en tarjetas interactivas al pasar el cursor.

6. Animacion

Decision     Opciones                          Decision

────────

Intensidad   ninguna · sutil · marcada   sutil

Transiciones de 180-240 ms en hover y apertura de menu. Sin parallax ni
animacion automatica. Respetar la preferencia de reducir movimiento.

7. Logo y menu

────────

Decision                Opciones                Decision

────────

Logo (archivo en        o “sin logo, solo       pack/logos/ruta_motor_logo.svg +
pack/logos/ + texto   nombre”                 texto alternativo: “RUTA MOTOR”
alternativo)

Tipo de menu            barra · desplegable desplegable
· desplegable-siempre

Encabezado fijo arriba  si · no             si al bajar

El logo se describe como logotipo tipografico “RUTA MOTOR” en Montserrat
Bold, con una linea roja inspirada en una carretera. No usar emblemas de
fabricantes. En escritorio, barra horizontal; en pantallas menores a 768
px, boton de menu.

8. Mapa del sitio

────────

Pagina         Ruta           Archivo                      Texto en el    Titulo de la
menu           pestana

────────

Inicio         /            src/pages/index.astro      Inicio         Ruta Motor |
Tu proxima
ruta empieza
aqui

Catalogo       /catalogo    src/pages/catalogo.astro   Catalogo       Catalogo de
autos | Ruta
Motor

Guia           /guia        src/pages/guia.astro       Guia           Guia para
elegir auto |
Ruta Motor

Nosotros       /nosotros    src/pages/nosotros.astro   Nosotros       Sobre Ruta
Motor | Ruta
Motor

Contacto       /contacto    src/pages/contacto.astro   Contacto       Contacto | Ruta Motor

9. Contenido por pagina

Pagina: Inicio (/)

Seccion: Portada

* id: portada
* Titulo: Tu proxima ruta empieza aqui.
* Texto: Descubre vehiculos, compara estilos y encuentra la
categoria que encaja con tu forma de moverte. Todo empieza con una
buena eleccion.
* Elementos (lista: titulo + descripcion de cada uno, o
“ninguno”): Etiqueta “EXPLORA EL MUNDO MOTOR”.
* Imagenes (archivo en pack/imagenes/ + texto alternativo, o
“ninguna”): pack/imagenes/hero_ruta_motor.webp - automovil
deportivo moderno en una carretera al atardecer, toma lateral
amplia, sin logotipos visibles, espacio libre a la izquierda para el
titular.
* Botones (texto -> destino, o “ninguno”): “Explorar catalogo”
-> /catalogo; “Aprender a elegir” -> /guia.
* Disposicion (celular / computadora): celular: encabezado, bloque
principal con titular y auto, tarjetas apiladas en una columna;
computadora: encabezado horizontal, hero ancho con texto a la
izquierda y auto a la derecha, despues tres tarjetas en fila.
* Referencia aplicada: 1a

Seccion: Explora por categoria

* id: explora-por-categoria
* Titulo: ¿Que tipo de auto buscas?
* Texto: Empieza por el estilo de vehiculo que mejor responde a tu
dia a dia.
* Elementos: Deportivos — Diseno dinamico y una experiencia de
conduccion enfocada en el rendimiento. SUV — Espacio y
versatilidad para planes cotidianos y escapadas. Electricos —
Conoce una alternativa de movilidad impulsada por energia electrica.
* Imagenes: pack/imagenes/categoria_deportivos.webp - deportivo
en carretera; pack/imagenes/categoria_suv.webp - SUV en entorno
urbano; pack/imagenes/categoria_electricos.webp - vehiculo
electrico junto a punto de carga.
* Botones: “Ver todas las categorias” -> /catalogo.
* Disposicion: celular: titulo y texto, luego tres tarjetas
apiladas; computadora: titulo y texto arriba, tres tarjetas en una
fila.
* Referencia aplicada: 2a

Seccion: Modelos destacados

* id: modelos-destacados
* Titulo: Disenados para distintas rutas.
* Texto: Una seleccion visual para comenzar a explorar. Las
imagenes y nombres de ejemplo no representan disponibilidad
comercial.
* Elementos: Deportivo moderno — Lineas deportivas y perfil
bajo. SUV urbano — Una carroceria versatil para ciudad y viajes.
Electrico contemporaneo — Diseno limpio y movilidad electrica.
* Imagenes: pack/imagenes/modelo_deportivo.webp - deportivo
moderno; pack/imagenes/modelo_suv.webp - SUV en entorno urbano;
pack/imagenes/modelo_electrico.webp - vehiculo electrico en
entorno moderno.
* Botones: “Ver detalles” -> /catalogo#deportivos; “Ver
detalles” -> /catalogo#suv; “Ver detalles” ->
/catalogo#electricos.
* Disposicion: celular: tres tarjetas apiladas; computadora: tres
tarjetas en fila.
* Referencia aplicada: 1b

Seccion: Como elegir

* id: como-elegir
* Titulo: El auto correcto empieza con las preguntas correctas.
* Texto: Piensa en tus recorridos habituales, el espacio que
necesitas, los costos de uso y las opciones de energia antes de
comparar modelos.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: “Leer la guia” -> /guia.
* Disposicion: celular: bloque de texto y boton apilados;
computadora: bloque de texto con boton debajo, dentro de una seccion
horizontal.
* Referencia aplicada: ninguna

Seccion: CTA final

* id: cta-final
* Titulo: ¿Listo para explorar?
* Texto: Recorre el catalogo y descubre distintas formas de llegar
mas lejos.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: “Ver catalogo” -> /catalogo.
* Disposicion: celular: texto y boton apilados; computadora: texto
y boton en un bloque horizontal.
* Referencia aplicada: ninguna

Pagina: Catalogo (/catalogo)

Seccion: Encabezado del catalogo

* id: encabezado-catalogo
* Titulo: Catalogo de autos.
* Texto: Explora distintas categorias y compara caracteristicas
generales para encontrar opciones que quieras investigar con mas
detalle.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: titulo y texto apilados; computadora:
encabezado ancho con titulo y texto.
* Referencia aplicada: 2b

Seccion: Filtros

* id: filtros
* Titulo: POR DEFINIR
* Texto: POR DEFINIR
* Elementos: Categoria: Todas / Deportivos / SUV / Electricos.
Orden: Recomendados / Nombre A-Z.
* Imagenes: ninguna.
* Botones: “Limpiar filtros”.
* Disposicion: celular: controles apilados; computadora: filtros
en una fila encima de la cuadricula.
* Referencia aplicada: 2a

Seccion: Cuadricula de vehiculos

* id: cuadricula-vehiculos
* Titulo: POR DEFINIR
* Texto: POR DEFINIR
* Elementos: Deportivo moderno — Perfil bajo, diseno dinamico y
enfoque en la experiencia de conduccion. SUV urbano — Espacio
flexible y una silueta pensada para distintos recorridos. Electrico
contemporaneo — Una opcion para conocer la movilidad electrica y
sus necesidades de carga.
* Imagenes: pack/imagenes/catalogo_deportivo.webp - vehiculo
deportivo de tres cuartos frontal;
pack/imagenes/catalogo_suv.webp - SUV en entorno urbano;
pack/imagenes/catalogo_electrico.webp - vehiculo electrico junto a
cargador.
* Botones: “Ver detalles” -> ficha del modelo (ruta POR DEFINIR);
“Consultar” -> /contacto.
* Disposicion: celular: tarjetas apiladas en una columna;
computadora: cuadricula de tres tarjetas por fila.
* Referencia aplicada: 1b, 2a

Seccion: Aviso de datos ilustrativos

* id: aviso-datos-ilustrativos
* Titulo: POR DEFINIR
* Texto: Los vehiculos e imagenes de ejemplo son ilustrativos.
Esta pagina no confirma inventario, precios, autonomia, consumo ni
disponibilidad. Verifica los datos tecnicos con el fabricante o
distribuidor autorizado.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: aviso de texto en un bloque; computadora:
aviso de texto en un bloque a lo ancho del contenido.
* Referencia aplicada: ninguna

Seccion: CTA de consulta

* id: cta-consulta
* Titulo: ¿Quieres orientacion para comparar opciones?
* Texto: POR DEFINIR
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: “Escribir a Ruta Motor” -> /contacto.
* Disposicion: celular: texto y boton apilados; computadora: texto
y boton en una fila.
* Referencia aplicada: ninguna

Pagina: Guia (/guia)

Seccion: Encabezado de guia

* id: encabezado-guia
* Titulo: Guia para elegir tu proximo auto.
* Texto: Una buena decision empieza por entender tus necesidades,
no por elegir el primer diseno que te guste.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: titulo y texto apilados; computadora:
encabezado ancho con titulo y texto.
* Referencia aplicada: 2b

Seccion: Empieza por tu rutina

* id: empieza-por-tu-rutina
* Titulo: Empieza por tu rutina
* Texto: POR DEFINIR
* Elementos: Ciudad — considera dimensiones, facilidad de
estacionamiento y consumo. Viajes frecuentes — revisa comodidad,
espacio de equipaje y seguridad. Familia o carga — compara plazas,
accesos y capacidad util. Interes en electrificacion — investiga
donde cargar, autonomia real y garantia de bateria.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: lista de opciones apiladas; computadora:
opciones distribuidas en bloques.
* Referencia aplicada: ninguna

Seccion: Conoce las categorias

* id: conoce-las-categorias
* Titulo: Conoce las categorias
* Texto: POR DEFINIR
* Elementos: Deportivo — prioriza estilo y sensaciones de
conduccion; comprueba si responde al uso diario que necesitas. SUV
— suele ofrecer una posicion de asiento elevada y espacio
flexible; compara dimensiones y consumo. Electrico — funciona con
motor electrico; revisa autonomia, tiempos y opciones de carga segun
tus recorridos.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: tres elementos apilados; computadora: tres
bloques en fila.
* Referencia aplicada: ninguna

Seccion: Preguntas antes de decidir

* id: preguntas-antes-de-decidir
* Titulo: Preguntas antes de decidir
* Texto: ¿Cual es mi presupuesto total? ¿Cuantas personas viajan
normalmente? ¿Donde estacionare? ¿Que costos de mantenimiento debo
investigar? ¿Que equipamiento de seguridad incluye la version
exacta? ¿Puedo probar el vehiculo y revisar sus condiciones?
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: “Explorar categorias” -> /catalogo; “Pedir
orientacion” -> /contacto.
* Disposicion: celular: texto y botones apilados; computadora:
texto ancho con botones debajo.
* Referencia aplicada: ninguna

Pagina: Nosotros (/nosotros)

Seccion: Presentacion

* id: presentacion
* Titulo: Una forma mas clara de explorar el mundo motor.
* Texto: Ruta Motor es un proyecto editorial ficticio creado para
organizar informacion sobre automoviles de una manera visual, util y
facil de recorrer. Reunimos categorias, ideas y preguntas clave para
que cada persona pueda investigar con mas claridad antes de tomar
una decision.
* Elementos: ninguno.
* Imagenes: POR DEFINIR
* Botones: ninguno.
* Disposicion: celular: titulo y texto apilados; computadora:
titulo y texto en un bloque ancho.
* Referencia aplicada: 2b

Seccion: Nuestros principios

* id: nuestros-principios
* Titulo: Nuestros principios
* Texto: POR DEFINIR
* Elementos: Claridad — explicamos las categorias con lenguaje
directo. Criterio — diferenciamos informacion general de datos que
deben confirmarse. Curiosidad — celebramos el diseno, la
tecnologia y las distintas formas de movilidad.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: tres elementos apilados; computadora: tres
bloques en fila.
* Referencia aplicada: ninguna

Seccion: Informacion responsable

* id: informacion-responsable
* Titulo: Informacion responsable
* Texto: Las fotografias pueden ser ilustrativas. No afirmamos
representar una concesionaria real ni vender vehiculos. Los precios,
disponibilidad y datos tecnicos deben verificarse con fuentes
oficiales antes de cualquier decision de compra.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: “Explorar el catalogo” -> /catalogo.
* Disposicion: celular: texto y boton apilados; computadora: texto
en bloque ancho y boton debajo.
* Referencia aplicada: ninguna

Pagina: Contacto (/contacto)

Seccion: Encabezado de contacto

* id: encabezado-contacto
* Titulo: Hablemos de tu proxima ruta.
* Texto: ¿Estas comparando categorias o tienes una pregunta sobre
el contenido? Escribenos y cuentanos que estas buscando.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: titulo y texto apilados; computadora:
encabezado ancho con titulo y texto.
* Referencia aplicada: ninguna

Seccion: Formulario

* id: formulario
* Titulo: POR DEFINIR
* Texto: POR DEFINIR
* Elementos: Nombre (campo de texto, obligatorio); Correo
electronico (obligatorio); Categoria de interes (selector:
Deportivos / SUV / Electricos / Aun no lo se); Mensaje
(obligatorio); casilla: “Acepto que se utilicen mis datos unicamente
para responder a este mensaje”.
* Imagenes: ninguna.
* Botones: “Enviar mensaje”.
* Disposicion: celular: campos apilados en una columna;
computadora: formulario en bloque centrado.
* Referencia aplicada: ninguna

Seccion: Contacto directo y redes

* id: contacto-directo-y-redes
* Titulo: POR DEFINIR
* Texto: POR DEFINIR
* Elementos: Instagram -> https://www.instagram.com/rutamotor.ec/
(enlace propuesto; confirmar disponibilidad); YouTube ->
https://www.youtube.com/ (canal aun no creado; reemplazar por enlace
propio).
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: correo y enlaces de redes apilados;
computadora: datos de contacto en un bloque.
* Referencia aplicada: ninguna

Seccion: Preguntas frecuentes

* id: preguntas-frecuentes
* Titulo: Preguntas frecuentes
* Texto: ¿Venden autos? — No. Ruta Motor es una vitrina
informativa conceptual y no ofrece inventario real. ¿Los datos
tecnicos son definitivos? — No. Deben verificarse con el
fabricante o distribuidor. ¿Puedo pedir una recomendacion? — Si,
mediante el formulario de contacto del proyecto.
* Elementos: ninguno.
* Imagenes: ninguna.
* Botones: ninguno.
* Disposicion: celular: preguntas y respuestas apiladas;
computadora: lista de preguntas y respuestas en un bloque ancho.
* Referencia aplicada: ninguna

10. Contacto y pie de pagina

────────

Campo                               Decision

────────

Correo                              hola@rutamotor.ec (propuesto; crear y
verificar antes de publicar)

Redes (nombre -> enlace)           Instagram ->
https://www.instagram.com/rutamotor.ec/
(confirmar disponibilidad); YouTube ->
https://www.youtube.com/ (canal aun no
creado, reemplazar por enlace propio)

Texto del pie                       © 2026 Ruta Motor. Proyecto academico ficticio. Imagenes ilustrativas; verifica los datos con fuentes oficiales. · Inicio · Catalogo · Guia · Nosotros · Contacto · Privacidad.

Preguntas

* Confirmar los nombres exactos de archivo de las fuentes Montserrat e
Inter dentro de pack/fuentes/.
* Confirmar si las capturas reales de Tesla y Porsche deben sustituir
las recreaciones esquematicas del PDF.
* Confirmar si el correo hola@rutamotor.ec se creara y verificara
antes de publicar.
* Confirmar si la cuenta de Instagram rutamotor.ec existe y cual es
el enlace correcto.
* Indicar el enlace definitivo del canal de YouTube, o confirmar que
no se incluira.
* Definir si la pagina Nosotros necesita una imagen; el plan no
especifica un archivo para esa seccion.
* Definir el titulo y el texto de la seccion Filtros de Catalogo.
* Definir el titulo y el texto introductorio de la Cuadricula de
vehiculos.
* Definir la ruta de cada ficha de modelo para los botones “Ver
detalles”.
* Definir el texto de introduccion de la CTA de consulta en Catalogo.
* Definir el texto introductorio de “Empieza por tu rutina” y “Conoce
las categorias”.
* Definir el titulo y texto introductorio del Formulario y de Contacto
directo y redes.
* Confirmar si el formulario sera funcional o solo una demostracion
visual.
* Confirmar si se incluira una pagina o enlace real de Privacidad;
aparece en el pie pero no esta en el mapa del sitio.
* Confirmar si los identificadores de ancla #deportivos, #suv y
#electricos deben apuntar a filtros, tarjetas o paginas de
detalle.

Notas de contraste

* Texto #F4F6F8 sobre fondo #101820: aproximadamente 16:1, cumple.
* Texto #F4F6F8 sobre superficie #1C2733: aproximadamente 13:1,
cumple.
* Texto suave #B8C2CC sobre fondo #101820: aproximadamente 9:1,
cumple.
* Texto sobre marca #FFFFFF sobre marca #B91C2C: aproximadamente
6:1, cumple.
* Confirmar los valores con WebAIM Contrast Checker antes de aprobar
la implementacion.

Archivos que debo tener

pack/fuentes/

* POR DEFINIR - archivo de Montserrat, pesos 600 y 700.
* POR DEFINIR - archivo de Inter, pesos 400, 500 y 600.

pack/imagenes/

* hero_ruta_motor.webp
* categoria_deportivos.webp
* categoria_suv.webp
* categoria_electricos.webp
* modelo_deportivo.webp
* modelo_suv.webp
* modelo_electrico.webp
* catalogo_deportivo.webp
* catalogo_suv.webp
* catalogo_electrico.webp

pack/logos/

* ruta_motor_logo.svg

Otros archivos nombrados en el plan

* pack/plan.pdf

