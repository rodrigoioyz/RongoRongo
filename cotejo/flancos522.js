'use strict'
const {L,proy}=require('./exacto522f'),{salida}=require('./base')
const {diccionarios}=require('./vecinos522.json')
const contar=(l,p)=>l.filter(p).length
const todos=[]
for(const {id,a,f,m,n} of L){
 if(id==='Cb13')continue
 const dic=diccionarios[id[0]]
 for(let i=1;i<n-1;i++){
  const u=a[i-1],v=a[i+1],t=a[i]
  if(!u.x||u.s!==v.s||u.s===t.s)continue
  const w=dic[u.x]?.w
  const ws=w==null?[]:f.flatMap((s,j)=>j>0&&j+1<m&&f[j-1].voz.includes(w)&&f[j+1].voz.includes(w)?[j]:[])
  const cerca=ws.filter(j=>Math.abs(j-t.z)<=4)
  const j=cerca.length===1?cerca[0]:null
  todos.push({id,G:i+1,lado:u.s,medio:t.s,x:t.x,w,ws:ws.map(j=>f[j].W),cerca:cerca.map(j=>f[j].W),
   centro:f[t.z].W,W:j===null?null:f[j].W,voz:j===null?[]:f.slice(j-1,j+2).map(t=>t.voz),ariki:j!==null&&f[j].voz.includes(48)})
 }
}
const resumen=[todos,todos.filter(t=>t.w!=null),todos.filter(t=>t.W!=null),todos.filter(t=>t.ariki)].map(l=>[l.length,contar(l,t=>[522,99].includes(t.x))])
const antecedentes=[405,755].map(x=>({x,grupos:L.flatMap(({id,a})=>a.flatMap((t,i)=>t.x===x&&a[i+2]?.s===t.s?[{id,G:t.G,s:t.s,interior:a[i+1].s}]:[]))}))
salida('flancos522',{resumen,todos,antecedentes})
