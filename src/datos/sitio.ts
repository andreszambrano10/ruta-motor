export const SITIO = {
  nombre: 'Ruta Motor',
  eslogan: 'Tu proxima ruta empieza aqui.',
  descripcion:
    'Ruta Motor reune deportivos, SUV y autos electricos en una vitrina clara y moderna. Explora modelos, compara caracteristicas y encuentra tu proxima ruta.',
  logo: {
    src: '/logos/ruta_motor_logo.jpg',
    alt: 'RUTA MOTOR',
  },
  correo: 'hola@rutamotor.ec',
  redes: [
    {
      nombre: 'Instagram',
      url: 'https://www.instagram.com/rutamotor.ec/',
      nota: 'enlace propuesto; confirmar disponibilidad',
    },
    {
      nombre: 'YouTube',
      url: 'https://www.youtube.com/',
      nota: 'canal aun no creado; reemplazar por enlace propio',
    },
  ],
  pieTexto:
    '© 2026 Ruta Motor. Proyecto academico ficticio. Imagenes ilustrativas; verifica los datos con fuentes oficiales.',
};

export const MENU = [
  { texto: 'Inicio', ruta: '/', titulo: 'Ruta Motor | Tu proxima ruta empieza aqui' },
  { texto: 'Catalogo', ruta: '/catalogo', titulo: 'Catalogo de autos | Ruta Motor' },
  { texto: 'Guia', ruta: '/guia', titulo: 'Guia para elegir auto | Ruta Motor' },
  { texto: 'Nosotros', ruta: '/nosotros', titulo: 'Sobre Ruta Motor | Ruta Motor' },
  { texto: 'Contacto', ruta: '/contacto', titulo: 'Contacto | Ruta Motor' },
];

export const VEHICULOS_CATALOGO = [
  {
    id: 'deportivos',
    nombre: 'Deportivo moderno',
    categoria: 'Deportivos',
    descripcion: 'Perfil bajo, diseno dinamico y enfoque en la experiencia de conduccion.',
    imagen: '/imagenes/catalogo_deportivo.webp',
    alt: 'vehiculo deportivo de tres cuartos frontal',
  },
  {
    id: 'suv',
    nombre: 'SUV urbano',
    categoria: 'SUV',
    descripcion: 'Espacio flexible y una silueta pensada para distintos recorridos.',
    imagen: '/imagenes/catalogo_suv.webp',
    alt: 'SUV de diseno moderno',
  },
  {
    id: 'electricos',
    nombre: 'Electrico contemporaneo',
    categoria: 'Electricos',
    descripcion: 'Una opcion para conocer la movilidad electrica y sus necesidades de carga.',
    imagen: '/imagenes/catalogo_electrico.webp',
    alt: 'automovil electrico rojo',
  },
];
