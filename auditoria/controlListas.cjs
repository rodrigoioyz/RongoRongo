'use strict'
// Ejecutar desde cualquier directorio con node auditoria/controlListas.cjs
const assert = require('node:assert/strict')
const {rows} = require('../mamari/canto.json')
const {datos} = require('../serie022/graficos.js')
const listas = require('../serie022/repeticionesListas.json')
const referencia = require('../serie022/permutacionExacta.js').comprobar()

// Cada disposición del multiconjunto tiene igual multiplicidad al permutar posiciones.
function* ordenes(a) {
  if (!a.length) yield []
  for (const x of new Set(a)) {
    const resto = a.slice()
    resto.splice(resto.indexOf(x), 1)
    for (const p of ordenes(resto)) yield [x, ...p]
  }
}

// R060. Se mantiene el sentido de la regla y el número de peces en cada orientación.
const peces = rows.map(r => r.head)
const cortes = a => Array.from({length:a.length + 1}, (_, k) =>
  a.filter((x, i) => x === (i < k ? 'arriba' : 'abajo')).length)
const observado = cortes(peces)
const todos = [...ordenes(peces)].map(cortes)
const res = {
  cortes: observado, ordenes: todos.length,
  igualOMejorBuscando: todos.filter(a => Math.max(...a) >= Math.max(...observado)).length,
  igualOMejorTrasIV: todos.filter(a => a[4] >= observado[4]).length
}
assert.deepEqual([res.ordenes,res.igualOMejorBuscando,res.igualOMejorTrasIV],[56,8,4])

// R213. Pearson sobre pares. Una ventana constante puntúa cero, como en R213.
function vector(n, f) {
  const a = []
  for (let i=0;i<n;i++) for (let j=i+1;j<n;j++) a.push(f(i,j))
  const media = a.reduce((s,x) => s+x,0) / a.length
  const norma = Math.sqrt(a.reduce((s,x) => s + (x-media)**2,0))
  return a.map(x => norma ? (x-media)/norma : 0)
}
function medir(lista, fusion, modo) {
  const n = modo === 'ocho' ? 8 : 9
  const p = datos[0].P.entre.map(x => new Set(x.componentes.map(c=>fusion && c===81 ? 8 : c)))
  assert.deepEqual([...p[8]],[553])
  // Solo se retienen los componentes que pueden contribuir a una intersección.
  const ids = [...new Set(p.flatMap(s=>[...s]))].filter(c=>p.filter(s=>s.has(c)).length>1)
  const firmas = p.slice(0,n).map(s=>ids.filter(c=>s.has(c)).join(','))
  const sets = new Map(firmas.map(s=>[s,new Set(s ? s.split(',') : [])]))
  const ventanas = []
  for(let k=1;k<=lista.n-n+1;k++) for(const invertir of [false,true]) {
    const pos = i=>k+(invertir ? n-1-i : i)
    ventanas.push(vector(n,(i,j)=>Math.min(2,lista.repeticiones.filter(g=>
      g.includes(pos(i)) && g.includes(pos(j))).length)))
  }
  function mejor(orden) {
    const v = vector(n,(i,j)=>[...sets.get(orden[i])].filter(x=>sets.get(orden[j]).has(x)).length)
    return Math.max(...ventanas.map(w=>w.reduce((s,x,i)=>s+x*v[i],0)))
  }
  const r = mejor(firmas)
  let favor=0, total=0
  const fijo = modo === 'cierreFijo'
  for(const a of ordenes(fijo ? firmas.slice(0,-1) : firmas)) {
    if(mejor(fijo ? [...a,firmas.at(-1)] : a) >= r-1e-10) favor++
    total++
  }
  return {r:+r.toFixed(7),favor,total,p:+(favor/total).toFixed(7)}
}
const resultados = listas.map((lista,i)=>{
  const fila = {lista:lista.lista}
  for(const tipo of ['unidos','separados']) {
    const z = fila[tipo] = {}
    for(const m of ['nueve','cierreFijo','ocho']) z[m] = medir(lista,tipo==='unidos',m)
    const {directo,inverso,favor,total,p} = referencia[i][tipo]
    assert.deepEqual(z.nueve,{r:Math.max(directo,inverso),favor,total,p})
  }
  return fila
})
assert.equal(resultados[8].unidos.cierreFijo.favor,8)
assert.equal(resultados[7].separados.ocho.favor,24)
assert.equal(resultados[3].unidos.ocho.r,1)
console.log(JSON.stringify({orientaciones:res,listas:resultados},null,2))
