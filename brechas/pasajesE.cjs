// B734. Desde la raíz: node brechas/pasajesE.cjs p59.txt p61.txt
// Una página por archivo, solo texto. Ver pasajesE.md para origen y delimitación.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const lugares = ['kioe uri','piringa aniva','te pei','te pou']
const leer = f => fs.readFileSync(f,'utf8')
function extraer(txt) {
  const t = txt.toLowerCase().replace(/\s+/gu,' ').trim()
  const inicios = [...t.matchAll(/\btuu ki te kioe uri\b/g)]
  assert.equal(inicios.length,1,'Hace falta exactamente un inicio por página')
  const s = t.slice(inicios[0].index)
  const fin = /\bhe nape i te ingoa ko te pou(?: a hau maka)?(?: o hiva)?\b/.exec(s)
  assert.ok(fin,'No se encontró la fórmula final de Te Pou')
  const zona = s.slice(0,fin.index+fin[0].length)
  const hallados = [...zona.matchAll(/\b(kioe uri|piringa aniva|te pei|te pou)\b/g)]
  const orden = hallados.map(m=>m[0]).filter((v,i,a)=>v!==a[i-1])
  const conteos = lugares.map(l=>{
    const xs = hallados.filter(m=>m[0]===l)
    const cierre = xs.length>0 && /^ a hau maka o hiva\b/.test(zona.slice(xs.at(-1).index+l.length))
    return [xs.length,Number(cierre)]
  })
  return {orden,conteos}
}
function comparar(foto,otro) {
  const coincide = i => foto.filter((v,j)=>v[i]===otro[j][i]).length
  return {menciones:coincide(0),cierre:coincide(1)}
}
function verificar(args) {
  const csv = leer(path.join(__dirname,'pasajesE.tsv')).trim().split(/\r?\n/).slice(1)
  assert.equal(csv.length,4)
  const rows = csv.map((x,i)=>{
    const [nombre,filas,...nums] = x.split('\t')
    assert.equal(nombre.toLowerCase(),lugares[i])
    assert.match(filas,/^\d+-\d+$/)
    assert.equal(nums.length,6)
    nums.forEach((n,j)=>assert.match(n,j%2?/^[01]$/:/^[1-9]\d*$/))
    return nums.map(Number)
  })
  const foto = rows.map(r=>r.slice(0,2))
  assert.ok(args.length===2 || args.length===0,'Usar dos archivos o ninguno')
  console.log(args.length?'Extracción desde los textos suministrados':'Solo consistencia del TSV, sin releer los textos')
  for (let idx=0;idx<2;idx++) {
    const esperado = rows.map(r=>r.slice(2+2*idx,4+2*idx))
    const {orden,conteos} = args.length ? extraer(leer(args[idx])) : {orden:lugares,conteos:esperado}
    assert.deepEqual(orden,lugares)
    assert.deepEqual(conteos,esperado)
    const cuenta = comparar(foto,conteos)
    console.log('Página',59+idx*2,conteos,cuenta)
    assert.deepEqual(cuenta,idx===0?{menciones:4,cierre:4}:{menciones:3,cierre:0})
  }
}
if (require.main===module) verificar(process.argv.slice(2))
module.exports = {extraer,comparar}
