'use strict'
const {orden,estado,clave}=require('./muestra.cjs')
const {fuente}=require('./cotejoBordes.cjs')
const {z}=require('./descomponer.cjs')
const {lista}=require('./trios.json')
const {coincidencias}=require('../baston/conciliarBarras.json')
const assert=require('node:assert/strict')
const archivo=Object.fromEntries(fuente.trim().split('\n').map(row=>{
 const [k,s]=row.split(',')
 return ['I'+Number(k.slice(2)),s.split('-')]
}))
const scores=new Map(z.flat().map(t=>[t.ref,t]))
const comun=new Map(coincidencias.map(t=>[clave(t.id,t.pos+Number(!t.marca.includes('.'))),t]))
const campos=['ref','ordenSinBarras','originalCSV','grupo','componentesVisibles','legibleCSV','izq','marcaCSV',
 'campoMarca','acuerdo','barraImpresa','flancosImpresos','seleccion','L','R','score','cuota','trioComienza','trioAcabaAntes']
const datos=[]
for(const {id,gs} of orden){
 const f=archivo[id]
 for(const [i,g] of gs.entries()){
  const ref=clave(id,g.k),u=scores.get(ref),b=estado.get(ref),m=comun.get(ref),h=gs[i-1]
  const marca=/^999/.test(f[g.k-1])?g.k:g.k>1&&/^999[ht]?$/.test(f[g.k-2])?g.k-1:0
  assert.equal(b?.estado==='comun',!!m)
  if(m)assert.equal(marca,m.pos)
  const antes=lista.filter(t=>t.izq.ref===ref),despues=lista.filter(t=>t.der.ref===ref)
  const motivo=!i?'inicio':b.estado==='duda'?'disputa':!b.legible?'duda':!b.quedanDos?'vacio':'incluido'
  assert.equal(motivo==='incluido',!!u)
  datos.push([ref,i+1,f[g.k-1],g.literal,g.v.join('.'),+g.limpio,h?.k,
   marca?f[marca-1]:'',marca||'',b?.estado||'inicio',m?.impreso,m?.par,motivo,
   u?.l,u?.r,u?.s,u?.w,antes.map(t=>t.ref).join(','),despues.map(t=>t.ref).join(',')])
 }
}
assert.equal(datos.length,1649)
assert.equal(new Set(datos.map(t=>t[0])).size,1649)
for(const [k,n] of [[7,97],[10,96],[17,218],[18,218]])assert.equal(datos.filter(t=>t[k]).length,n)
assert.equal(datos.filter(t=>(t[17]||t[18])&&t[12]==='incluido').length,299)
if(process.argv.includes('--resumen')){
 const cantidad=t=>datos.filter(t).length
 console.log(JSON.stringify({grupos:datos.length,union:cantidad(t=>t[17]||t[18]),doble:cantidad(t=>t[17]&&t[18]),
 doblesIncluidos:cantidad(t=>t[17]&&t[18]&&t[12]==='incluido'),doblesConBarra:cantidad(t=>t[17]&&t[18]&&t[10]),
 doblesConBarraIncluidos:cantidad(t=>t[17]&&t[18]&&t[10]&&t[12]==='incluido')},null,2))
}else console.log([campos,...datos].map(t=>t.join('\t')).join('\n'))
