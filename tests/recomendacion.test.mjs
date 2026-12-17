import test from 'node:test';
import assert from 'node:assert/strict';
import { recomendar } from '../src/datos/recomendacion.ts';

test('recomienda deportivos según diseño y ocio', () => {
  assert.equal(recomendar('ocio', 'diseno', 'no').resultado, 'deportivos');
});
test('recomienda SUV según espacio y uso familiar', () => {
  assert.equal(recomendar('familia', 'espacio', 'duda').resultado, 'suv');
});
test('recomienda eléctricos con prioridad eléctrica y recarga', () => {
  assert.equal(recomendar('ciudad', 'electricidad', 'si').resultado, 'electricos');
});
test('advierte cuando la recarga no está confirmada', () => {
  assert.ok(recomendar('ciudad', 'electricidad', 'no').nota);
  assert.ok(recomendar('ciudad', 'electricidad', 'duda').nota);
});
test('las 27 combinaciones producen una categoría válida y una explicación', () => {
  for (const uso of ['ciudad', 'familia', 'ocio']) {
    for (const prioridad of ['diseno', 'espacio', 'electricidad']) {
      for (const carga of ['si', 'no', 'duda']) {
        const r = recomendar(uso, prioridad, carga);
        assert.ok(['deportivos', 'suv', 'electricos'].includes(r.resultado));
        assert.ok(r.motivo.length > 20);
      }
    }
  }
});
