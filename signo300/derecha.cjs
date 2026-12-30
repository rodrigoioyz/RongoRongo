'use strict'
const {D1,D2,T,rel,campo,escribir}=require('./base.cjs')
const filas=[]
for(const [capa,m] of Object.entries({D1,D2})){
 for(const [id,g] of m){
  const a=g.flatMap((v,i)=>v.map((x,k)=>({n:Math.abs(x),i,k})))
  for(const [j,t] of a.entries()){
   if(t.n!==93)continue
   const hallado=a[j-2]?.n===27&&a[j-1]?.n===76
   if(!hallado&&id[0]!=='I')continue
   const i=t.i
   filas.push({capa,ref:id+'#'+(i+1),objetivo:+hallado,escalaGrupo:+(g[i-1]?.map(Math.abs).join('.')==='27.76'&&g[i].length===1),
    antes:g.slice(Math.max(i-3,0),i).map(x=>x.join('.')).join(' – '),grupo:g[i].join('.'),despues:g.slice(i+1,i+3).map(x=>x.join('.')).join(' – ')})
  }
 }
}
const literales=[...campo.values()].filter(t=>t.loc[0]==='I'&&/093/.test(t.txt))
const todo=T.filter(t=>t.num===93&&rel(t,-1)?.num===76&&rel(t,-2)?.num===27).map(t=>t.ref)
const comienzos=T.filter(t=>t.o==='I'&&t.id==='Ia01'&&t.k>1&&t.k===t.tam&&t.num===76&&rel(t,1)?.k===1)
 .map(t=>({ref:t.ref,forma:t.raw,derecha:rel(t,1).raw}))
escribir({literales,todo,filas,comienzos},{derecha:filas})
