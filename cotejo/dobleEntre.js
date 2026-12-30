'use strict'
const {O,capa,plano,sitios,L,matrices,buscar}=require('./cadenaEntre'),{salida}=require('./base')
const ordenes=[[4,600],[600,4]]
// Conservar todos los pares de palabras en el mismo segmento o en dos sucesivos.
// Indexar por la primera, incluso si hay palabras repetidas.
function pares(f){
 const z=f.flatMap(t=>t.voz.flatMap((x,j)=>[95,40].includes(x)?[{x,W:t.W,l:t.lectura,j:j+1}]:[]))
 return z.flatMap((a,i)=>z.slice(i+1).filter(b=>a.x!==b.x&&b.l-a.l<=1).map(b=>({a,b})))
}
const orales=L.flatMap(({id,f})=>pares(f).map(p=>({id,...p})))
const lineas=O.map(o=>capa(o).flatMap(({id,g,filas:f})=>{
 const z=plano(g),v=orales.filter(a=>a.id===id)
 return ordenes.flatMap(q=>sitios(z,q).map(({i})=>{
  const G=z[i].G,H=z[i+1].G,desde=Math.round((G-.5)*f.length/g.length+.5)
  // Distancia proporcional aproximada, nunca corregida manualmente.
  const aciertos=v.filter(p=>p.a.x===(q[0]===4?95:40))
  const dist=p=>Math.abs(p.a.l-desde)
  return {id,G,H,q,grupos:g.slice(G-1,H),desde,
   misma:aciertos.map(p=>[p.a.W,p.b.W,dist(p)]),
   contraria:v.filter(p=>!aciertos.includes(p)).map(p=>[p.a.W,p.b.W,dist(p)])}
 }))
}))
// El final doble es un contraste retrospectivo con límites de línea fijos.
const final=[40,4,600,40,4,600]
const recitado=[77,95,40,77,95,40]
const escritos=matrices.map(m=>buscar(m,final).map(t=>[t.id,t.G,t.de.length]))
const dichos=L.flatMap(({id,f})=>f.flatMap((a,i)=>{
 const b=f.slice(i,i+6)
 return b.length===6&&b.every((w,j)=>w.voz.includes(recitado[j]))?[{id,W:a.W,restan:f.length-i-6}]:[]
}))
const finales=O.map(o=>capa(o).flatMap(({id,g,filas:f})=>{
 const gs=g.flatMap((s,i)=>s.includes(40)?[i+1]:[]),ws=f.filter(w=>w.voz.includes(77)).map(w=>w.W)
 if(gs.length<2||gs.length!==ws.length)return []
 if(gs.at(-2)!==g.length-3||gs.at(-1)!==g.length-1)return []
 return [{id,gs,ws,grupos:g.slice(-4),voz:f.slice(-6)}]
}))
salida('dobleEntre',{lineas,orales,final,recitado,escritos,dichos,finales})
