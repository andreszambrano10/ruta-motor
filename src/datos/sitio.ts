export const SITIO = {
  nombre: 'Ruta Motor',
  eslogan: 'Tu próxima ruta empieza aqui.',
  descripcion:
    'Ruta Motor reúne deportivos, SUV y autos electricos en una vitrina clara y moderna. Explora modelos, compara caracteristicas y encuentra tu próxima ruta.',
  logo: {
    src: '/logos/ruta_motor_logo.jpg',
    alt: 'RUTA MOTOR',
  },
  pieTexto:
    '© 2026 Ruta Motor. Proyecto académico ficticio. Imágenes ilustrativas; verifica los datos con fuentes oficiales.',
};

export const MENU = [
  { texto: 'Inicio', ruta: '/', titulo: 'Ruta Motor | Tu próxima ruta empieza aquí' },
  { texto: 'Catálogo', ruta: '/catalogo', titulo: 'Catálogo de autos | Ruta Motor' },
  { texto: 'Guía', ruta: '/guia', titulo: 'Guía para elegir auto | Ruta Motor' },
  { texto: 'Nosotros', ruta: '/nosotros', titulo: 'Sobre Ruta Motor | Ruta Motor' },
  { texto: 'Contacto', ruta: '/contacto', titulo: 'Contacto | Ruta Motor' },
];

export const VEHICULOS_CATALOGO = [
  {
    id: 'deportivos',
    nombre: 'Deportivo moderno',
    categoria: 'Deportivos',
    descripcion: 'Perfil bajo, diseño dinámico y enfoque en la experiencia de conduccion.',
    imagen: '/imagenes/catalogo_deportivo.webp',
    alt: 'Vehículo deportivo de tres cuartos frontal',
    etiquetas: ['Perfil bajo', 'Diseño deportivo'],
    uso: 'Para quienes priorizan el diseño y disfrutan de recorridos de ocio.',
    criterios: ['Comodidad para el uso habitual', 'Espacio disponible para pasajeros y equipaje', 'Costos de mantenimiento y consumo'],
  },
  {
    id: 'suv',
    nombre: 'SUV urbano',
    categoria: 'SUV',
    descripcion: 'Espacio flexible y una silueta pensada para distintos recorridos.',
    imagen: '/imagenes/catalogo_suv.webp',
    alt: 'SUV de diseño moderno',
    etiquetas: ['Versatilidad', 'Espacio'],
    uso: 'Para quienes buscan espacio flexible para sus actividades cotidianas y viajes.',
    criterios: ['Capacidad de carga y distribución interior', 'Tamaño para estacionar en ciudad', 'Consumo y equipamiento de seguridad'],
  },
  {
    id: 'electricos',
    nombre: 'Eléctrico contemporáneo',
    categoria: 'Eléctricos',
    descripcion: 'Una opción para conocer la movilidad eléctrica y sus necesidades de carga.',
    imagen: '/imagenes/catalogo_electrico.webp',
    alt: 'Automóvil eléctrico rojo',
    etiquetas: ['Movilidad eléctrica', 'Planificación de carga'],
    uso: 'Para quienes quieren conocer alternativas eléctricas y pueden planificar su recarga.',
    criterios: ['Disponibilidad de puntos de carga', 'Autonomía según el fabricante y condiciones de uso', 'Garantía de batería y costos de recarga'],
  },
];
