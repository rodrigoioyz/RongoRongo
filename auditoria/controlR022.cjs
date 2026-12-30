// Auditoria de R022. Desde la raiz: node auditoria/controlR022.cjs
// No ejecuta ni corrige los programas historicos. Solo lee sus matrices y el HTML.
'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {inflateSync} = require('node:zlib')
const raiz = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '..')
const leer = ruta => fs.readFileSync(path.join(raiz, ruta), 'utf8')
const fuente = leer('experimentos/Prueba_144_Tahua.js')
const html = leer('informes/Conteo_y_lectura_144.html')
const [o, alt] = JSON.parse(inflateSync(Buffer.from(fuente.match(/[A-Za-z0-9+/=]{500,}/)[0], 'base64')))
const publicado = JSON.parse(html.match(/^const D=(\{.*\})$/m)[1])
const palabras = Object.fromEntries([...fuente.match(/^const dic=\{(.*)\}$/m)[1]
  .matchAll(/'?([^',:]+)'?:'([a-z0-9]+)'/g)].map(([, w, n]) => [w, parseInt(n, 36)]))
const completo = Object.fromEntries(Object.entries(publicado.anclas).map(([k, w]) => [k, palabras[w]]))
assert.equal(Object.keys(completo).length, 15)
assert(Object.values(completo).every(Number.isInteger))
const seis = Object.fromEntries([3, 6, 9, 40, 600, 700].map(k => [k, completo[k]]))
const tahua = new Map(alt)

// Reconstruccion independiente. Se guardan todas las aristas optimas y se
// recorre el grafo desde el ultimo vertice. No hacen falta matrices inversas.
// Una diagonal bonificada siempre falta en el filtro de la linea 50 de R022:
// si F + bono + R <= optimo y bono > 0, entonces F + R < optimo.
function revisar([id, W, G], dic) {
  const n = G.length, m = W.length
  const premio = G.map(g => W.map(w => !g.some(x => [144, 59, 5].includes(x))
       && g.some(x => dic[x] !== undefined && w.includes(dic[x])) ? 4 : 0))
  const f = Array.from({length: n + 1}, () => new Int32Array(m + 1))
  for (let i = 0; i <= n; i++) f[i][0] = -i
  for (let j = 0; j <= m; j++) f[0][j] = -j
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    f[i][j] = Math.max(f[i-1][j]-1, f[i][j-1]-1, f[i-1][j-1]+premio[i-1][j-1])
  }
  const accesible = f.map(fila => new Uint8Array(fila.length))
  accesible[n][m] = 1
  const grupos = G.map((g, i) => ({i: i+1, g, salto: false, original: [], revision: []}))
  for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) {
    if (!accesible[i][j]) continue
    if (j && f[i][j] === f[i][j-1]-1) accesible[i][j-1] = 1
    if (i && f[i][j] === f[i-1][j]-1) {
      accesible[i-1][j] = 1
      grupos[i-1].salto = true
    }
    if (i && j && f[i][j] === f[i-1][j-1]+premio[i-1][j-1]) {
      accesible[i-1][j-1] = 1
      grupos[i-1].revision.push(j)
      if (!premio[i-1][j-1]) grupos[i-1].original.push(j)
    }
  }
  assert(accesible[0][0])
  return [id, grupos]
}

for (const modelo of ['posiciones', 'posiciones2', 'seis']) {
  // En R022 solo cambia Tahua para posiciones2.
  const datos = o.map(([id, W, G]) => [id, W, modelo === 'posiciones2' && tahua.has(id) ? tahua.get(id) : G])
  const porLinea = new Map(datos.map(r => revisar(r, modelo === 'seis' ? seis : completo)))
  const grupos = [...porLinea.values()].flat()
  const modificados = grupos.filter(r => r.revision.length !== r.original.length)
  const cambios = []
  const objetivo = a => a.filter(([, g]) => g.includes(144) || g.includes(59))
  for (const {id, voz, posibles} of publicado[modelo]) {
    const candidatos = k => porLinea.get(id).filter(r => r[k].includes(voz))
      .map(r => [r.i, r.g, !r.salto && r[k].length === 1])
    assert.deepEqual(candidatos('original'), posibles)
    const nuevos = candidatos('revision')
    assert.deepEqual(objetivo(nuevos), objetivo(posibles))
    if (JSON.stringify(nuevos) !== JSON.stringify(posibles)) cambios.push({id, voz, posibles, nuevos})
  }
  assert.equal(cambios.length, 1)
  assert.deepEqual(cambios[0], {id:'Ab3',voz:10,posibles:[],nuevos:[[5,[40,3],false],[6,[50,3],false]]})
  console.log(modelo, 'grupos con cambios / total', modificados.length, grupos.length)
  console.log('Filas con cambios / total', cambios.length, publicado[modelo].length, JSON.stringify(cambios))
  console.log('Sin cambios entre candidatos 144 y 059')
}
