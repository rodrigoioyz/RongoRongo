'use strict'
const {leer,csv,limpiar,salida,tabla}=require('./base.js'),assert=require('node:assert/strict')
const filas=csv('list_entries.csv').map((r,i)=>{
 const e=r.entry.split('-').map(limpiar)
 assert.equal(i,+r.id)
 assert.equal(e.length,+r.len)
 const a=e.map(u=>u.split('.')[0]).filter(h=>!['000','001','002','003','004','005'].includes(h))
 return {id:i,t:r.tablet,l:r.side,line:r.line,p:+r.pos,d:r.delimiter,n:e.length,e:e.join('-'),a,b:a.slice(1).map((y,j)=>a[j]+'-'+y)}
})
const pares=[],iguales=[],libres=new Set(filas.map(x=>x.id)),familias=[]
for(const x of filas)for(const y of filas.slice(x.id+1)){
 const par=[x.id,y.id],signos=[...new Set(x.a.filter(v=>y.a.includes(v)))],serie=x.b.filter(v=>y.b.includes(v))
 if(x.e===y.e)iguales.push(par)
 if(signos.length<2&&!serie.length)continue
 pares.push({par,piezas:x.t+y.t,signos,serie})
 libres.delete(x.id); libres.delete(y.id)
}
while(familias.flat().length+libres.size<filas.length){
 const grupo=[filas.find(x=>!libres.has(x.id)&&!familias.flat().includes(x.id)).id]
 for(const id of grupo)for(const {par} of pares)if(par.includes(id))for(const j of par)if(!grupo.includes(j))grupo.push(j)
 familias.push(grupo)
}
const sinAmbos=[...libres].filter(i=>!iguales.flat().includes(i))
const K=JSON.parse(leer('tablets.json')).K
const contrastes=['Kr','Kv'].map(cara=>{
 const seq=Object.keys(K).filter(k=>k.startsWith(cara)).sort((x,y)=>+x.slice(2)-y.slice(2)).flatMap(k=>
 K[k].replace(/\*$/,'').split('-').map((u,i)=>({line:cara+k.slice(2).padStart(2,'0'),p:i,u:limpiar(u)})))
 const datos=filas.filter(x=>x.l===cara).map((x,i,lista)=>{
  const j=seq.findIndex(t=>t.p===x.p&&t.line===x.line)
  assert.equal(seq[j-1].u,x.d)
  assert.equal(x.e,seq.slice(j,j+x.n).map(t=>t.u).join('-'))
  assert.ok(seq[j+x.n].u.startsWith('380.001'))
  if(i)assert.equal(seq.slice(j-1-lista[i-1].n,j-1).map(t=>t.u).join('-'),lista[i-1].e)
  return {id:x.id,con3:x.d.endsWith('.003'),antes:i?lista[i-1].n:null,despues:x.n}
 })
 return {cara,datos}
})
salida('listas',{n:filas.length,formas:tabla(filas.map(x=>x.l+' '+x.d)),iguales,pares,familias,libres:[...libres],sinAmbos,contrastes})
