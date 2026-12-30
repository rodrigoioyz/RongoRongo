'use strict'
const {L,O,capa,buscar,CUATRO}=require('./cadenaEntre'),{salida}=require('./base')
const objetivo=[6,194,95,40]
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(t=>[x,...t])):[[]]
function orden(s,q){
 let i=0
 for(const x of s)if(x===q[i])i++
 return i===q.length
}
function trios(q){
 return L.flatMap(({id,f})=>f.flatMap((w,j)=>{
  if(!f[j+2]||!w.voz.includes(q[0])||!f[j+1].voz.includes(q[1])||!orden(f[j+2].voz,q.slice(2)))return []
  return [{id,inicio:w.W,ventana:f.slice(j,j+3).map(t=>t.voz)}]
 }))
}
const ternas=perm(objetivo).map(q=>({q,casos:trios(q)}))
const filas=O.map(o=>capa(o).flatMap(({id,filas:f,g})=>{
 const gs=g.flatMap((s,i)=>s.includes(7)?[i]:[]),ws=f.flatMap((s,i)=>s.voz.includes(194)?[i]:[])
 if(!gs.length&&!ws.length)return []
 const pares=gs.length===ws.length?gs.map((i,k)=>{
  const j=ws[k],x=g[i-1],y=g[i+1],v=f[j-1]?.voz||[],z=f[j+1]?.voz||[]
  return {G:i+1,W:f[j].W,x,rei:g[i],y,v,w:f[j].voz,z,barra:x?.includes(11)||false,
   doble:y?.join('.')==='4.600',henua:v.includes(6),iheManu:orden(z,[95,40])}
 }):[]
 return [{id,ng:gs.length,nw:ws.length,pares}]
}))
const ordenLibre=L.flatMap(({id,f})=>f.flatMap((t,j)=>{
 for(let n=1;n<=4&&j+n<=f.length;n++){
  const w=f.slice(j,j+n)
  if(t.voz.includes(6)&&orden(w.flatMap(u=>u.voz),objetivo))return [{id,W:t.W,n,voz:w.map(u=>u.voz)}]
 }
 return []
}))
const graficos=O.map(o=>buscar(capa(o).map(({id,g})=>[id,g]),CUATRO))
const n3=L.reduce((s,l)=>s+Math.max(0,l.m-2),0)
salida('vozEntre',{objetivo,ternas,filas,ordenLibre,graficos,n3})
