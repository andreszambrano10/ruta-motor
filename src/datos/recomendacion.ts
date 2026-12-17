export type Uso = 'ciudad' | 'familia' | 'ocio';
export type Prioridad = 'diseno' | 'espacio' | 'electricidad';
export type Carga = 'si' | 'no' | 'duda';
export type Categoria = 'deportivos' | 'suv' | 'electricos';

export function recomendar(uso: Uso, prioridad: Prioridad, carga: Carga) {
  const puntos: Record<Categoria, number> = { deportivos: 0, suv: 0, electricos: 0 };
  if (uso === 'ciudad') { puntos.suv += 1; puntos.electricos += 2; }
  if (uso === 'familia') puntos.suv += 4;
  if (uso === 'ocio') puntos.deportivos += 4;
  if (prioridad === 'diseno') puntos.deportivos += 5;
  if (prioridad === 'espacio') puntos.suv += 5;
  if (prioridad === 'electricidad') puntos.electricos += 5;
  if (carga === 'si') puntos.electricos += 2;
  if (carga === 'no') puntos.electricos -= 5;
  if (carga === 'duda') puntos.electricos -= 2;
  const preferencias: Record<Prioridad, Categoria> = { diseno: 'deportivos', espacio: 'suv', electricidad: 'electricos' };
  const orden: Categoria[] = [preferencias[prioridad], ...(['suv', 'electricos', 'deportivos'] as Categoria[])];
  const resultado = orden.reduce((mejor, actual) => puntos[actual] > puntos[mejor] ? actual : mejor);
  const motivos: Record<Categoria, string> = {
    deportivos: 'El diseño y el uso de ocio destacan entre tus respuestas. Compara también comodidad y espacio antes de elegir.',
    suv: 'El espacio, la versatilidad o las necesidades cotidianas pesan en tu perfil. Compara las dimensiones y el consumo.',
    electricos: 'La movilidad eléctrica encaja con tus preferencias. Revisa las opciones de recarga y autonomía antes de decidir.',
  };
  const nota = carga !== 'si' && prioridad === 'electricidad'
    ? 'Como todavía no tienes confirmada una opción de carga, investiga ese punto antes de considerar un eléctrico.'
    : '';
  return { resultado, motivo: motivos[resultado], nota };
}
