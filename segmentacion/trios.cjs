'use strict'
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
const {z}=require('./descomponer.cjs')
const {estado,clave}=require('./muestra.cjs')
const {trios}=JSON.parse(execFileSync(process.execPath,[__dirname+'/../auditoria/controlBarras.cjs','--detalle'],{encoding:'utf8'}))
const limites=require('../baston/fronteras513.json').limites
const lookup=new Map(z.flat().map(t=>[t.ref,t]))
function borde(ref,marca){
 const t=lookup.get(ref),b=estado.get(ref)
 if(!t){
  const motivo=!b?'inicio de linea':b.estado==='duda'?'en disputa':!b.legible?'lectura incierta':'flanco vacio'
  return {ref,motivo}
 }
 assert.equal(Boolean(t.y),marca)
 return {ref,s:t.s,w:t.w}
}
const lista=trios.map(({ref,antes,despues,x,y,z})=>{
 const t=limites.find(t=>clave(t.id,t.k)===ref)
 assert.deepEqual(t.s,[x,y,z])
 const izq=borde(ref,antes),der=borde(clave(t.id,t.d),despues)
 const clase=antes?(despues?'ambas':'antes'):(despues?'despues':'ninguna')
 return {ref,clase,s:t.s,izq,der}
})
function resumir(a){
 const b=a.filter(t=>!t.izq.motivo&&!t.der.motivo)
 const n=p=>b.filter(t=>p(t.izq.w,t.der.w)).length
 const e=a.flatMap(t=>[t.izq,t.der]).filter(v=>!v.motivo)
 const u=new Set(e.map(t=>t.ref))
 return {total:a.length,dos:b.length,soloUno:e.length-2*b.length,extremos:e.length,sitios:u.size,
 ambosSeguros:n((i,d)=>i===1&&d===1),ambosPosibles:n((i,d)=>i>0&&d>0),
 unoSeguro:n((i,d)=>i===1||d===1),algunEmpateParcial:n((i,d)=>(i>0&&i<1)||(d>0&&d<1)),
 refs:b.filter(t=>t.izq.w&&t.der.w).map(t=>t.ref)}
}
const unicos=[...new Set(lista.flatMap(t=>[t.izq,t.der]).filter(t=>!t.motivo).map(t=>t.ref))].map(r=>lookup.get(r))
const sal={total:resumir(lista),por:Object.fromEntries(['ambas','antes','despues','ninguna'].map(k=>[k,resumir(lista.filter(t=>t.clase===k))])),
 distintos:{n:unicos.length,b:unicos.filter(t=>t.y).length,enteros:unicos.filter(t=>t.w===1).length,aciertos:unicos.filter(t=>t.y&&t.w===1).length,parciales:unicos.filter(t=>t.w>0&&t.w<1).length},lista}
console.log(JSON.stringify(sal,null,2))
