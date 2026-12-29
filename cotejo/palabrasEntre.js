'use strict'
const {L}=require('./cadenaEntre'),{salida}=require('./base')
const sec=(v,s,i)=>s.every((x,j)=>v[i+j]===x)
function buscar(s){
 return L.flatMap(({id,f})=>f.flatMap((t,j)=>t.voz.flatMap((_,k)=>{
  if(!sec(t.voz,s,k))return []
  return [{id,W:t.W,pos:k+1,voz:t.voz,siguiente:t.voz[k+s.length]??null,
   mismo:t.voz.slice(k+s.length).includes(40),despues:f[j+1]?.voz.includes(40)||false}]
 })))
}
const maTo=buscar([83,36]),iheTau=buscar([95,219])
const dobles=L.flatMap(({id,f})=>{
 const z=f.flatMap(t=>t.voz.flatMap((_,k)=>sec(t.voz,[83,36],k)?[{W:t.W,l:t.lectura,k:k+1}]:[]))
 return z.slice(1).flatMap((b,i)=>b.l-z[i].l<=1?[{id,a:z[i],b}]:[])
})
const tramos=L.flatMap(({id,f})=>f.flatMap((w,j)=>{
 if(!w.voz.includes(194))return []
 const vecinos=f.slice(Math.max(0,j-2),j+3)
 if(!vecinos.some(t=>t.voz.includes(40)))return []
 return [{id,W:w.W,voz:vecinos.map(t=>[t.W,t.voz])}]
}))
salida('palabrasEntre',{maTo,iheTau,dobles,tramos})
