'use strict'
const {L,O,capa,matrices,plano,sitios}=require('./cadenaEntre'),{salida}=require('./base')
const valor={7:194,4:95,600:40}
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(t=>[x,...t])):[[]]
const ordenes=perm([7,4,600])
const porVoz=L.flatMap(({id,f})=>{
 const z=f.flatMap(t=>t.voz.flatMap((x,k)=>Object.values(valor).includes(x)?[{x,W:t.W,l:t.lectura,k:k+1}]:[]))
 return z.flatMap((a,i)=>z.slice(i+1).flatMap((b,j)=>z.slice(i+j+2).flatMap((c,k)=>{
  if(new Set([a.x,b.x,c.x]).size!==3||c.l-a.l>2)return []
  const w=[a,b,c]
  return [{id,v:w.map(t=>t.x),W:w.map(t=>t.W),Rei:w.find(t=>t.x===194).W,consecutivos:!j&&!k}]
 })))
})
function lista(m){
 return ordenes.map(q=>({q,casos:m.flatMap(([id,g])=>{
  const z=plano(g)
  return sitios(z,q).map(({i})=>{
   const a=z.slice(i,i+3),G=a.find(t=>t.x===7).G
   return {id,G,grupos:g.slice(z[i].G-1,z[i+2].G)}
  })
 })}))
}
const archivo=matrices.map(lista)
const contraste=O.map(o=>{
 const l=capa(o)
 const grafia=lista(l.map(({g,id})=>[id,g])).flatMap(({q,casos})=>casos.map(c=>({...c,q,v:q.map(x=>valor[x])})))
 const anclas=l.flatMap(({g,id,filas})=>{
  const gs=g.flatMap((a,i)=>a.includes(7)?[i+1]:[]),ws=filas.filter(t=>t.voz.includes(194)).map(t=>t.W)
  if(gs.length!==ws.length)return []
  return gs.map((G,k)=>{
   const W=ws[k],s=grafia.filter(a=>a.id===id&&a.G===G),v=porVoz.filter(a=>a.id===id&&a.Rei===W)
   return {id,G,W,s,v,acierto:s.length===1&&v.length===1&&s[0].v.join()===v[0].v.join()}
  })
 })
 return {grafia,anclas,sueltos:porVoz.filter(a=>!anclas.some(b=>a.id===b.id&&a.Rei===b.W))}
})
salida('giroEntre',{valor,archivo,porVoz,contraste})
