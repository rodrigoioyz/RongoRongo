'use strict'
const {O,capa,plano,L,matrices,buscar}=require('./cadenaEntre'),{salida}=require('./base')
const familias=[99,522]
function graficos(g){
 const z=plano(g)
 return z.flatMap((t,i)=>t.x===7?[-1,1].flatMap(lado=>{
  const a=z[i+lado]
  return familias.includes(a?.x)?[{G:t.G,lado,figura:a.x,Gfig:a.G}]:[]
 }):[])
}
function orales(f){
 return f.flatMap((w,i)=>w.voz.includes(194)?[-1,1].flatMap(lado=>{
  const a=f[i+lado]
  return a?.voz.includes(48)?[{W:w.W,lado,Rei:w.voz,Wtitulo:a.W,titulo:a.voz}]:[]
 }):[])
}
const datos=O.map(o=>{
 const filas=capa(o).map(({id,g,filas:f})=>{
  const gs=g.flatMap((t,i)=>t.includes(7)?[i+1]:[]),ws=f.flatMap((w,i)=>w.voz.includes(194)?[i]:[])
  const signos=graficos(g),voz=orales(f)
  const pares=gs.length===ws.length?gs.map((G,i)=>{
   const j=ws[i],W=f[j].W,s=signos.filter(t=>t.G===G),v=voz.filter(t=>t.W===W)
   const alrededores=[-1,1].filter(d=>f[j+d]).map(d=>({lado:d,voz:f[j+d].voz}))
   return {id,G,W,s,v,alrededores}
  }):[]
  return {id,signos,voz,pares}
 })
 const anclas=filas.flatMap(t=>t.pares)
 const casos=anclas.filter(t=>t.s.length||t.v.length)
 const otras=anclas.filter(t=>!t.s.length)
 const sinPar=filas.filter(t=>(t.signos.length||t.voz.length)&&!t.pares.length)
 const interseccion=a=>a.length?[...new Set(a[0].filter(x=>a.every(v=>v.includes(x))))]:[]
 const comunes=interseccion(casos.map(t=>t.v[0]?.titulo||[]))
 const controles=otras.flatMap(t=>t.alrededores).filter(a=>a.voz.includes(48))
 return {total:anclas.length,casos,nOtras:otras.length,nLados:otras.flatMap(t=>t.alrededores).length,
  controles,sinPar,comunes,anclas}
})
const exterior=matrices.map(m=>[...familias].flatMap(a=>[[a,7],[7,a]].map(q=>({q,
 lugares:buscar(m,q).map(t=>[t.id,t.G])}))))
const aaa=L.find(l=>l.id==='Aa2')
const sinTitulo={Aa2:aaa.f.filter(t=>t.voz.includes(48)).map(t=>t.W),
 termino577:L.flatMap(l=>l.f.filter(t=>t.voz.includes(577)).map(t=>[l.id,t.W]))}
salida('ladoEntre',{datos,exterior,sinTitulo})
