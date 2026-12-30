'use strict'
const {lista}=require('./copias.cjs')
const {lineas,unicos,agrupar}=require('./literal.cjs')
const indices=new Map()
for(const {id,seq} of lineas)seq.forEach((v,i)=>{if(v)indices.set(v.ref,{id,i})})
function agrupa(filtro){
 const a=lista.filter(filtro),padre=a.map((_,i)=>i)
 function raiz(i){return padre[i]===i?i:padre[i]=raiz(padre[i])}
 const usados=new Map()
 a.forEach((t,i)=>{
  for(const o of t.estrictoPiezas){
   const {id,i:j}=indices.get(t[o])
   for(let k=j-2;k<=j+2;k++){
    const ref=id+'#'+k
    if(usados.has(ref))padre[raiz(i)]=raiz(usados.get(ref))
    usados.set(ref,i)
   }
  }
 })
 const bloques=[...agrupar(a.map((v,i)=>({...v,raiz:raiz(i)})),t=>t.raiz)].map(([,v])=>v.map(t=>[t.clave,t.estrictoFormas,t.estrictoPiezas]))
 const cifras=[...agrupar(a.filter(t=>t.estricto==='igual con letra'),t=>t.estrictoFormas)].map(([f,t])=>[f,t.length,unicos(t.map(v=>raiz(a.indexOf(v)))).length])
 return {n:a.length,grupos:bloques.length,cifras,bloques}
}

const r={tres:agrupa(t=>t.estrictoPiezas==='HPQ'),hpq:agrupa(t=>t.familia==='HPQ'&&t.estricto!=='fuera'),gk:agrupa(t=>t.estrictoPiezas==='GK')}
console.log(JSON.stringify(r))
