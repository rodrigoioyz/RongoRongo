'use strict'
const {L,matrices,buscar}=require('./cadenaEntre'),{salida}=require('./base')
const apariciones=L.flatMap(({id,f,a})=>{
 const gs=a.filter(t=>t.k.includes(7)),ws=f.filter(t=>t.voz.includes(194))
 return f.flatMap((w,j)=>{
  const i=ws.indexOf(w)
  if(!w.voz.includes(265))return []
  const b=i!==-1&&gs.length===ws.length?gs[i]:null
  return [{id,W:w.W,antes:f[j-1]?.voz,voz:w.voz,G:b?.G,signo:b?.s,previo:b?a[b.G-2]?.s:undefined}]
 })
})
const pares=matrices.map(m=>buscar(m,[254,7]).map(t=>[t.id,t.G]))
// Excluir las tres líneas de desarrollo y no aprovechar Rei para corregir la alineación.
const resto=L.filter(t=>!['Cb11','Cb12','Cb13'].includes(t.id))
function medir(x,simple){
 return resto.flatMap(({id,a,f})=>a.filter(t=>t.x===x&&(!simple||/^0*\d+$/.test(t.s))).map(t=>{
  const w=f.slice(Math.max(0,t.z-1),t.z+2)
  return {id,G:t.G,s:t.s,W:f[t.z].W,persona:w.filter(v=>v.voz.includes(28)).map(v=>v.W),
   titulo:w.filter(v=>v.voz.includes(48)).map(v=>v.W),iri:w.filter(v=>v.voz.includes(56)).map(v=>v.W)}
 }))
}
const controles=[254,99,522].flatMap(x=>[true,false].map(simple=>({x,simple,muestra:medir(x,simple)})))
salida('vageEntre',{apariciones,pares,controles})
