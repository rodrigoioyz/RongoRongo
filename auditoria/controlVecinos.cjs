'use strict'
// Control de B409. node auditoria/controlVecinos.cjs
// Mantiene el entrenamiento y la semilla. Solo varían los vecinos visibles
// de las dos posiciones consultadas en la pieza que se dejó fuera.
const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path')
const leer = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8').replace(/\r\n/g,'\n')
const origen = leer('experimentos/Viento_lluvia.js')
const b = JSON.parse(leer('cotejo/recuperacion.json'))
assert.equal(require('node:crypto').createHash('sha256').update(origen).digest('hex'), b.hash)
const [M] = JSON.parse(require('node:zlib').inflateSync(Buffer.from(origen.match(/[a-zA-Z0-9+/=]{500,}/)[0],'base64')))
let estado = b.semilla
function muestra(a, k) {
  const bolsa = a.slice()
  for (let i=0; i<k; i++) {
    estado = (Math.imul(1664525,estado) + 1013904223) >>> 0
    const j = i + Math.floor(estado / 4294967296 * (bolsa.length-i))
    ;[bolsa[i],bolsa[j]] = [bolsa[j],bolsa[i]]
  }
  return bolsa.slice(0,k)
}
function extraer(matriz, copia) {
  const r = []
  for (const [id, grupos] of matriz) {
    if ((copia === 'H' ? 'PQK' : 'HQK').includes(id[0])) continue
    const h = grupos.map(g => g[0] > 0 && g[0] !== 999 ? g[0] : 0)
    h.forEach((x,i) => {
      const v = [-h[i-1],h[i+1]].filter(Boolean)
      if (x && v.length) r.push({x, v, id, i, pieza:id[0]})
    })
  }
  return r
}
function agrupar(ocurrencias) {
  const m = new Map()
  for (const t of ocurrencias) {
    if (!m.has(t.x)) m.set(t.x, {x:t.x, a:[], lados:[0,0], n:new Map()})
    const d = m.get(t.x)
    d.a.push(t)
    for (const v of t.v) {
      d.lados[Number(v>0)]++
      d.n.set(v,(d.n.get(v) || 0) + 1)
    }
  }
  return m
}
const media = a => a.reduce((s,x) => s+x,0) / a.length
const red = x => Math.round(x*1e6)/1e6
function prueba(matriz, ref) {
  const datos = extraer(matriz,ref.copia)
  const base = agrupar(datos)
  const piezas = [...new Set(datos.map(t => t.pieza))].sort()
  const porTipo = new Map()
  let sorteos = 0, repetidos = 0, contiguos = 0, casos = 0
  // Las 6 condiciones de cada versión consumen números aleatorios en el orden
  // de B409. Se reproduce todo el muestreo, pero solo se puntúa la fila k=2.
  for (const k of [2,5,12]) for (const p of ['*',...piezas]) {
    const mezcla = p === '*'
    const entren = mezcla ? base : agrupar(datos.filter(t => t.pieza !== p))
    const test = mezcla ? base : agrupar(datos.filter(t => t.pieza === p))
    const candidatos = [...entren.values()].filter(t => t.a.length >= b.min)
    const peso = (d,v) => Math.log((d.n.get(v)||0)+.5) - Math.log(d.lados[Number(v>0)]+.5*base.size)
    function credito(v,objetivo) {
      const valor = d => v.reduce((s,x) => s+peso(d,x),0)
      const meta = valor(objetivo)
      let delante=0, empates=0
      for (const d of candidatos) {
        const dif = valor(d)-meta
        if (dif>1e-9) delante++
        else if (Math.abs(dif)<=1e-9) empates++
      }
      return Math.max(0,Math.min(empates,3-delante)) / empates
    }
    for (const d of candidatos) {
      const a = test.get(d.x)?.a || []
      if (a.length < k || (mezcla && a.length-k < b.min)) continue
      const n = a.length === k ? 1 : b.N
      const totales = [0,0,0]
      for (let i=0; i<n; i++) {
        const par = muestra(a,k)
        if (mezcla || k!==2) continue
        sorteos++
        const visibles = par.flatMap(t => t.v)
        const sinOtrosCentros = par.flatMap((t,j) => t.v.filter(v => {
          const u = par[1-j]
          return t.id !== u.id || t.i + Math.sign(v) !== u.i
        }))
        const sinRepetir = visibles.filter(v => Math.abs(v) !== d.x)
        if (visibles.length !== sinOtrosCentros.length) contiguos++
        if (visibles.length !== sinRepetir.length) repetidos++
        const original = credito(visibles,d)
        totales[0] += original
        totales[1] += visibles.length === sinOtrosCentros.length ? original : credito(sinOtrosCentros,d)
        totales[2] += visibles.length === sinRepetir.length ? original : credito(sinRepetir,d)
      }
      if (mezcla || k!==2) continue
      casos++
      if (!porTipo.has(d.x)) porTipo.set(d.x,[])
      porTipo.get(d.x).push(totales.map(t => t/n))
    }
  }
  const resumen = j => ({
    top3:red(media([...porTipo.values()].map(a => media(a.map(t => t[j]))))),
    p200:red(media(porTipo.get(200).map(t => t[j])))
  })
  const fuente = ref.pruebas[0]
  assert.equal(fuente.k,2)
  assert.equal(porTipo.size,fuente.ajena.tipos)
  assert.equal(casos,fuente.ajena.casos)
  assert.equal(resumen(0).top3,fuente.ajena.top3)
  assert.equal(resumen(0).p200,fuente.p200)
  return {copia:ref.copia, tipos:porTipo.size, casos, sorteos, contiguos, repetidos,
    azar:fuente.ajena.azar, original:resumen(0), sinOtrosCentros:resumen(1), sinRepetir:resumen(2)}
}
const resultados = M.map((matriz,i) => b.resultados[i].map(ref => prueba(matriz,ref)))
console.log(JSON.stringify({D1:resultados[0], D2:resultados[1]},null,2))
