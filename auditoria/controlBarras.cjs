'use strict'
// Auditoría de los bordes de los 218 tríos de B147.
// Ejecutar con node auditoria/controlBarras.cjs. Sin descargas.
// Solo lee las tablas publicadas por B70 y B99. No verifica los trazos físicos.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const leer = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'baston', f), 'utf8'))
const b70 = leer('conciliarBarras.json')
const b99 = leer('fronteras513.json')
assert.equal(b70.sha256, b99.sha256)
assert.equal(b70.coincidencias.length, 96)
assert.equal(b99.limites.length, 499)

// Mismo criterio de inclusión literal que clasesYZ.js, B147, líneas 6 a 13.
const num = s => s.match(/\d{3}/g) ?? []
const cierto = s => !/[?!()]/.test(s) && !num(s).includes('000')
const ini = s => cierto(s) && num(s).length > 1 && num(s).at(-1) === '076'
const estricta = t => ini(t.s[0]) && ini(t.x) && !t.otras.length &&
  t.s.slice(1).every(s => cierto(s) && !num(s).includes('076'))

// La barra unida (999.440.076) comparte campo de I.csv con el inicio siguiente.
// Buscar por posición física de campo y no por existencia de una entrada previa.
// En I8#4 falta esa entrada previa, pero existe barra al comienzo.
const previas = b70.coincidencias.map(b => [b.id, b.pos + Number(!b.marca.includes('.'))])
const siguientes = b70.coincidencias.map(b => [b.id, b.pos])
// Control inverso de 076. B99 guarda los candidatos internos y el último de cada línea.
// ini() conserva las terminaciones numéricas de B248 incluyendo formas con letras.
// Esta fracción describe la presencia escrita de barras. No mide el total de frases.
const inicios = [...b99.limites, ...b99.finales].filter(t => ini(t.s[0]))
const antecedenteComun = t => previas.some(([id, k]) => id === t.id && k === t.k)
const inversa = {inicios:inicios.length, conBarraComun:inicios.filter(antecedenteComun).length}
assert.deepEqual(inversa, {inicios:448, conBarraComun:81})
function clasificar(t) {
  const antes = antecedenteComun(t)
  const despues = siguientes.some(([id, k]) => id === t.id && k === t.k + t.n)
  assert.equal(despues, Boolean(t.impreso))
  return {ref:t.id + '#' + t.k, antes, despues, x:t.s[0], y:t.s[1], z:t.s[2]}
}
const trios = b99.limites.filter(t => t.n === 3 && estricta(t)).map(clasificar)
const ambas = trios.filter(t => t.antes && t.despues)
const alguna = trios.filter(t => t.antes || t.despues)
const ninguna = trios.filter(t => !t.antes && !t.despues)
const bordes = {
  ambas: ambas.length,
  soloAntes: trios.filter(t => t.antes && !t.despues).length,
  soloDespues: trios.filter(t => !t.antes && t.despues).length,
  ninguna: ninguna.length
}
assert.equal(trios.length, 218)
assert.deepEqual(bordes, {ambas:9, soloAntes:39, soloDespues:31, ninguna:139})
const enZ = trios.filter(t => t.z === '090')
assert.equal(enZ.length, 12)
assert.equal(enZ.filter(t => t.despues).length, 0)

// Prueba de dos clases de B147. Cada aparición aporta una arista sin dirección.
// E - V + C es la dimensión del espacio de ciclos, incluidas aristas paralelas.
// Si vale 0 es un bosque. No puede forzar una contradicción entre dos clases.
function red(filas, clave = x => x) {
  const ady = new Map(), color = new Map()
  function enlazar(u,v) {
    if (!ady.has(u)) ady.set(u, [])
    ady.get(u).push(v)
  }
  for (const {y,z} of filas) {
    enlazar(clave(y),clave(z))
    enlazar(clave(z),clave(y))
  }
  let componentes = 0, bipartita = true
  for (const v of ady.keys()) {
    if (color.has(v)) continue
    componentes++
    const cola = [v]
    color.set(v, 0)
    for (const u of cola) for (const w of ady.get(u)) {
      if (!color.has(w)) {
        color.set(w, 1 - color.get(u))
        cola.push(w)
      } else if (color.get(w) === color.get(u)) bipartita = false
    }
  }
  return {pares:filas.length, tipos:ady.size, componentes,
    ciclosIndependientes:filas.length - ady.size + componentes, bipartita}
}
const numeros = s => num(s).join('.')
const redes = Object.fromEntries(Object.entries({trios, ambas, alguna, ninguna})
  .map(([nombre, filas]) => [nombre, {literal:red(filas), numerica:red(filas, numeros)}]))
assert.deepEqual(redes.alguna.literal,
  {pares:79, tipos:100, componentes:21, ciclosIndependientes:0, bipartita:true})
assert.equal(redes.alguna.numerica.bipartita, false)
assert.equal(redes.ninguna.literal.bipartita, false)

// Ciclo impar exacto al reducir 700f a 700 y 006V a 006.
const cadena = ['006', '700', '381', '070', '499', '006']
const ejemplo = ['I4#2','I13#73','I2#4','I2#8','I14#62'].map((ref,i) => {
  const t = alguna.find(a => a.ref === ref)
  assert.ok(t)
  assert.deepEqual([numeros(t.y),numeros(t.z)].sort(), cadena.slice(i,i+2).sort())
  return t
})
console.log(JSON.stringify({sha256Icsv:b70.sha256, inversa, bordes, ambas, enZ,
  redes, ejemplo, ...(process.argv.includes('--detalle') ? {trios} : {})}, null, 2))
