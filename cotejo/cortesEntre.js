'use strict'
const {matrices,plano,sitios,buscar,CUATRO,SEIS,hpq,original,valido}=require('./cadenaEntre'),{salida,tabla}=require('./base')
const base=t=>t.id[0]
const resumen=l=>[l.length,l.filter(t=>t.fusion).length,[...new Set(l.map(base))].sort().join('')]
const q=[[99,11],[522,11],[11,7],[7,4],[4,600],[600,522],[522,606],[11,7,4],[7,4,600],[4,600,522],[600,522,606],[11,7,4,600],[99,11,7,4,600],[522,11,7,4,600],[11,7,4,600,522]]
function obtener(m,u){
 const casos=m.flatMap(([id,g])=>{
  const f=plano(g)
  return sitios(f,u).map(({i})=>{
   const r=f.slice(i,i+u.length),b=f[i-1],d=f[i+u.length]
   return {id,G:r[0].G,K:r[0].K,fusion:r[0].G===r.at(-1).G,sueltos:r.every(s=>s.n===1),
    iz:b?.x??null,de:d?.x??null}
  })
 })
 const sinH=casos.filter(t=>!hpq(t.id)),libres=sinH.filter(t=>t.id!=='Aa2')
 return {u,todos:resumen(casos),sinLineas:resumen(casos.filter(t=>!original(t.id))),externos:resumen(sinH),
  libres:resumen(libres),iz:tabla(libres.map(t=>t.iz)),de:tabla(libres.map(t=>t.de)),casos}
}
function extremos(m){
 const pares=m.flatMap(([id,g])=>g.flatMap((t,i)=>{
  if(!t.some(x=>[99,522].includes(x))||!g[i+5]?.some(x=>[99,522].includes(x)))return []
  return [{id,G:i+1,serie:g.slice(i,i+6),simples:g.slice(i,i+6).every(s=>s.length===1&&valido(s[0]))}]
 }))
 const lineales=[]
 for(const x of [99,522])for(const y of [99,522])for(const [id,g] of m){
  const f=plano(g)
  for(let i=0;i+5<f.length;i++)if(f[i].x===x&&f[i+5].x===y&&f.slice(i,i+6).every(t=>valido(t.x)))
   lineales.push({id,G:f[i].G,seq:f.slice(i,i+6).map(t=>t.x)})
 }
 return {pares,lineales}
}
salida('cortesEntre',{datos:matrices.map(m=>({series:q.map(u=>obtener(m,u)),...extremos(m)}))})
