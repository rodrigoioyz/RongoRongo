'use strict'
// Desde la raíz de la rama investigacion/baston-y con Node.js 22 o posterior.
// Los dos primeros archivos son públicos. El tercero es la copia local de R198.
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const path = require('node:path')
const [csv, tablas, oral] = process.argv.slice(2)
if (!csv || !tablas || process.argv.length > 5) {
  console.error('Uso: node baston/verificarRango.js I.csv tablets.json [corpus_rapanui.csv]')
  process.exit(2)
}
const comprobar = (programa, args) => {
  const archivo = path.join(__dirname, programa + '.js')
  const salida = execFileSync(process.execPath, [archivo, ...args, '--verificar'], {encoding:'utf8'}).trim()
  assert.ok(salida === 'OK ' + programa || salida.startsWith('OK ' + programa + ' · '))
  console.log(salida)
}
const programas = ['rango021', 'rangoVoz', 'bordes13', 'puestoA', 'controlHetu']
for (const p of programas) comprobar(p, [csv, tablas])
comprobar('espaciosPQ', [])
if (oral) comprobar('marcosHistoricos', [oral])
else console.log('Omitida la regeneración de B357 por falta del CSV de R198. Se revisa su JSON publicado.')

const [r, v, b, a, h] = programas.map(p => require('./' + p + '.json'))
const m = require('./marcosHistoricos.json')
for (const d of [v, b, a, h]) {
  assert.deepEqual(d.firmas, r.firmas)
  assert.equal(d.hashM, r.hashM)
}
for (const i of r.recuento) {
  const dos = i.secos.filter(t => t.doble)
  assert.equal(dos.length, 1)
  assert.match(dos[0].l, /^Ia?13#11$/)
}
for (const voz of v.estudios) {
  const {signos, voces} = voz.rank.find(t => t.c === 48)
  assert.deepEqual([voz.n, signos.n, voces.n], [4221, 11, 77])
  for (const x of [signos, voces]) assert.deepEqual(x.radios, [0,0,0,0,0,2])
}
assert.deepEqual([m.tablas, m.filas], [94, 2960])
assert.deepEqual(m.grupos.find(t => !t.escolar).porK.find(t => t.k === 4).seis, [2,2,2])
for (const t of b.resultados) {
  const p = t.tramos.find(x => x.id[0] === 'P')
  assert.deepEqual([p.abrir.completas,p.cerrar.completas,p.celdas[3].justoAntes], [9,10,13])
  assert.deepEqual(['P','Q','H'].map(letra => t.lecturas.find(x => x.id[0] === letra).anterior), [13,13,110])
  const tahua = t.tramos.find(x => x.id === 'Aa1')
  assert.deepEqual(tahua.celdas[3].cuerpo, [551])
}
assert.deepEqual(a.ensayos.map(t => t.n), [455,6,13,2,9555,33])
assert.deepEqual(a.ensayos[1].intervalos.filter(x => x.cierre <= 4).map(x => x.fijos), [[21],[23],[25]])
for (const serie of h.firmas551) {
  const fuera = serie.filter(t => t.id !== 'Aa1')
  assert.equal(fuera.length, 12)
  assert.ok(fuera.every(t => /^[HPQ]/.test(t.id) && t.s.includes('551')))
}
for (const c of h.cuadro) {
  assert.equal(c.control.length, 37)
  assert.deepEqual(c.clases.slice(0,3).map(t => t.n), [0,0,0])
}
console.log('OK B365 · Cruces de B348–B364. Pruebas regeneradas ' + (oral ? '7/7' : '6/7'))
