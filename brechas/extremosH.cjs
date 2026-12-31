'use strict'
// B822. Dos extremos del pasaje de Schürr. Búsqueda exploratoria por línea.
const {tabla,assert}=require('./base.cjs')
const {series,ok,etiqueta,config}=require('./tercera003.cjs')
const a=[],b=[]
for(const [id,r] of series('RRC')){
 const anclas=r.filter(t=>t.k===1&&t.raw==='4.line.90f')
 const finales=[]
 for(let i=2;i<r.length;i++){
  const w=r.slice(i-2,i+1),[u,v,z]=w
  if(u.x!==50||!ok(v.x)||z.x!==3||z.k!==z.n)continue
  const prev=anclas.filter(t=>t.g<u.g),ultimo=prev.at(-1)
  finales.push(z)
  b.push({id,inicio:u.ref,k:u.k,fin:z.ref,cortes:config(w),grupos:etiqueta(w),
   anclas:prev.length,ultima:ultimo?.ref??'-',entre:ultimo?u.g-ultimo.g-1:'-',
   interior:ultimo?r.filter(t=>t.g>ultimo.g&&t.g<u.g&&t.k===1).map(t=>t.raw).join(' '):'-'})
 }
 for(const t of anclas)a.push({id,ref:t.ref,posteriores:finales.filter(z=>z.g>t.g).map(z=>z.ref).join(' ')||'-'})
}
assert(b.some(t=>t.fin==='Bb3-006'))
assert(b.some(t=>t.fin==='Hv11-055'))
assert(b.some(t=>t.fin==='Rv5-020'))
tabla('extremosH',b)
tabla('iniciosH',a)
