'use strict'
// Dos sensibilidades retrospectivas. No son fuentes nuevas ni modelos de traducción.
const assert = require('node:assert/strict')
const fs = require('node:fs'), path = require('node:path')
const base = require('../cotejo/kokore.json')
function* ordenes(v) {
  if (!v.length) yield []
  for (const x of new Set(v)) {
    const resto = v.slice()
    resto.splice(resto.indexOf(x),1)
    for (const p of ordenes(resto)) yield [x,...p]
  }
}
// B412 conserva seis cortes internos. La alternativa admite también el del final.
function giros(v, cierre) {
  let i = 0
  const cortes = v.map(x=>i+=x)
  assert.equal(i,30)
  if (!cierre) cortes.pop()
  const ok = []
  for (let d=0;d<30;d++) {
    const c = cortes.map(x=>(x+d)%30)
    if ([[5,10],[19,23]].every(([a,b]) =>
      c.includes(a-1) && c.includes(b) && !c.some(x=>a<=x && x<b))) ok.push(d)
  }
  return ok
}
function contar(serie) {
  return {n:serie.length,libre:serie.filter(x=>x.d.length).length,
    fijo1:serie.filter(x=>x.d.includes(1)).length}
}
const limites = [false,true].map(cierre=>{
  const a = [...ordenes(base.observado)].map(v=>({v,d:giros(v,cierre)}))
  return {cierre,girosObservados:giros(base.observado,cierre),todos:contar(a),
    extremos:contar(a.filter(({v})=>v[0]===3 && v.at(-1)===5))}
})
assert.deepEqual(limites[0].todos,base.todos)
assert.deepEqual(limites[0].extremos,base.extremos)
assert.deepEqual(limites.map(x=>x.girosObservados),[[1],[1]])
assert.deepEqual([limites[1].todos.libre,limites[1].extremos.libre],[63,9])

// R163–164. Probar los dos intervalos de Hua a Motohi sin usar Maharu ni Atua.
// Se excluyen las celdas compuestas. La alineación propuesta sigue siendo condicional.
const csv = fs.readFileSync(path.join(__dirname,'../mamari/journal.pone.0353287.s002.csv'),'utf8')
const [ids,...filas] = csv.trim().split(/\r?\n/).map(l=>l.split(','))
assert.equal(ids.length,49)
assert(filas.every(f=>f.length===ids.length))
const distancias = ids.slice(1).flatMap((id,j)=>{
  const a = filas.map(f=>f[j+1])
  if (!a.includes('matofi')) return []
  assert.equal(a.filter(x=>x==='matofi').length,1)
  const pos = a.indexOf('matofi')
  assert(pos>=6)
  return [{id,menos6:a[pos-6],menos5:a[pos-5]}]
})
const externas = distancias.filter(x=>!x.id.startsWith('RPN'))
assert.equal(externas.length,8)
assert.equal(externas.filter(x=>x.menos6==='fua').length,6)
assert.equal(externas.filter(x=>x.menos5==='fua').length,0)
assert.deepEqual(externas.filter(x=>!x.id.startsWith('MRQ')).map(x=>x.id),['MGV'])
console.log(JSON.stringify({limites,distancias},null,2))
