'use strict'
// Para cargar el registro con letras se necesita cotejo/tablets.json, como en B606.
const assert=require('node:assert/strict')
const {matrices:[t,d,e],T}=require('../cotejo/tramo450')
const {filas,subconjunto}=require('../cotejo/cruceCabeza')
const {evaluar}=require('../cotejo/reservaCabeza')
const mapa=m=>new Map(m)
function comparar(m){
 const z=mapa(m)
 const compartidas=t.filter(([id])=>z.has(id))
 const iguales=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 const exactas=compartidas.filter(([id,g])=>iguales(g,z.get(id)))
 const distintas=compartidas.filter(([id,g])=>!iguales(g,z.get(id).map(a=>a.map(Math.abs))))
 return {lineas:m.length,piezas:new Set(m.map(([id])=>id[0])).size,
  comunes:compartidas.length,exactas:exactas.length,absolutas:compartidas.length-distintas.length,
  diferencias:distintas.map(([id])=>id)}
}
const cruces=[t,d,e].map(comparar)
assert.deepEqual(cruces[1].diferencias.sort(),['Qr9','Sa3'])

// Recalcular los contactos B487 admitiendo o separando las marcas negativas.
function vecinos(m,absoluto){
 const items={700:[],710:[],711:[]}
 for(const [id,g] of m){
  const a=g.flatMap(r=>r.length?r:[0]).map(x=>absoluto?Math.abs(x):x)
  a.forEach((x,i)=>{
   if(items[x])items[x].push({id,i,u:a[i-1],v:a[i+1]})
  })
 }
 const valido=x=>x>0&&x!==999
 const parejas=[[710,711],[710,700],[711,700]].map(([x,y])=>{
  const casos=[]
  for(const a of items[x])for(const b of items[y]){
   if(a.id===b.id&&Math.abs(a.i-b.i)<3)continue
   if(valido(a.u)&&valido(a.v)&&a.u===b.u&&a.v===b.v)casos.push([a.id,a.i+1,b.id,b.i+1])
  }
  return {x,y,casos}
 })
 return {n:[710,711,700].map(x=>items[x].length),parejas}
}
const peces=[d,e].map((m,i)=>{
 const original=vecinos(m,false),simple=vecinos(m,true),ref=require('../cotejo/paresIka.json').datos[i]
 assert.deepEqual(original.n,ref.n)
 assert.deepEqual(original.parejas.map(p=>p.casos.length),ref.comparaciones.map(p=>p.pares.length))
 return {numeros:original.n,familias:simple.n,pares:simple.parejas.map((p,j)=>{
  const q=original.parejas[j].casos
  return {signos:[p.x,p.y],antes:q.length,despues:p.casos.length,
   nuevosPorComponente:p.casos.filter(v=>!q.some(t=>t.join()===v.join()))}
 })}
})
// Conservar 099 como familia, cambiar únicamente qué se admite como 522.
const elegibles=subconjunto(filas(t),'A').filter(r=>r.fig)
const etiqueta=r=>T[r.id].split('-')[r.G-1].replace(/\*$/,'')
const cabezas=[['familia',/^522/],['solo522f',/^522f$/],['solo522',/^522$/]].map(([criterio,re])=>{
 const s=elegibles.filter(r=>r.y||re.test(etiqueta(r)))
 const {n,unos,z}=evaluar(s,true)
 const medidas=Object.fromEntries(['base','A','B'].map(k=>{
  const {aciertos,riesgo,sinEjemplo}=z[k]
  const empates=s.filter(a=>{
   const q=s.filter(b=>b.f!==a.f&&(k==='base'||a[k]===b[k]))
   return q.length===2*q.filter(v=>v.y).length
  }).length
  return [k,{aciertos,empates,sinEjemplo,riesgo}]
 }))
 return {criterio,n,unos,medidas}
})
assert.deepEqual(cabezas.map(c=>c.n),[87,52,38])
const pares=elegibles.filter(r=>r.B&&r.A).map(r=>[r.id,etiqueta(r)])
console.log(JSON.stringify({cruces,peces,cabezas,pares},null,2))
