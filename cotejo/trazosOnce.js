'use strict'
// B439. El canal rojo crece de negro (0) a blanco (255).
// Las columnas se miden en recortes estrechos del calco, no en fotografias.
const assert = require('node:assert/strict')
const {fuentes, casos} = require('./trazosOnce.json')

function medir(col) {
  // Cada intervalo oscuro exige una muestra clara a ambos lados en vertical.
  const claros = col.map((v, i) => v >= 192 ? i : -1).filter(i => i >= 0)
  const minimos = claros.slice(1).map((fin, j) =>
    Math.min(...col.slice(claros[j] + 1, fin)))
  const caidas = [96, 128, 160].map(u => minimos.filter(m => m < u).length)
  const tramo = Math.max(0, ...(col.map(v => v >= 192 ? '1' : '0').join('').match(/1+/g) || []).map(x => x.length))
  return {caidas, tramo}
}

function perfil(c) {
  assert.equal(c.rojo.length, c.y1 - c.y0)
  assert.ok(c.rojo.every(r => /^[0-9a-f]{14}$/.test(r)))
  const f = fuentes[c.linea.slice(0, 2)]
  assert.ok(c.y0 >= 0 && c.y1 <= f.alto && c.x >= 3 && c.x + 3 < f.ancho)
  const col = d => c.rojo.map(r => parseInt(r.slice((3+d)*2, (4+d)*2), 16))
  const {caidas, tramo} = medir(col(0))
  return [c.linea + '#' + c.grupo, c.x, c.y0, c.y1, caidas.join('/'), tramo, medir(col(-1)).caidas[1], medir(col(1)).caidas[1]].join(' ')
}
const filas = casos.map(perfil)
if (process.argv.includes('--verificar')) {
  const {createHash} = require('node:crypto')
  const suma = createHash('sha256').update(JSON.stringify({fuentes, casos})).digest('hex')
  assert.equal(suma, 'b2bc1b023e158bf56a500eaf0a2ec51c19912b41644fb47cba12ea8dbf100e3a')
  assert.equal(new Set(filas.map(f => f.split(' ')[0])).size, 20)
  assert.deepEqual(medir([0, 255, 127, 127, 255, 32]), {caidas:[0, 1, 1], tramo:1})
  assert.deepEqual(medir([0, 255, 255, 32]), {caidas:[0, 0, 0], tramo:2})
  assert.deepEqual(filas.map(f => +f.split(' ')[4].split('/')[1]),
    [0,4,0,4,4,3,0,3,0,3,3,0,0,2,2,3,0,3,2,3])
  assert.deepEqual(filas.map(f => +f.split(' ')[5]),
    [14,2,8,4,3,6,22,4,7,4,4,5,14,6,6,5,21,3,8,5])
  console.log('OK B439')
} else {
  console.log('lugar x y0 y1 caidas96/128/160 tramo izq128 der128')
  console.log(filas.join('\n'))
}
