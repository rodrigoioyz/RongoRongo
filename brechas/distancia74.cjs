'use strict'
// B811. Propuesta de Barthel p. 290, n. 5. Comparación de distancias fijas.
const {grupos,es,punto,ediciones,signo}=require('./sin074.cjs')
const {tabla,assert}=require('./base.cjs')
const {keys,val}=require('./basesAccion.cjs')
const detalle=[],totales=[],pasos=[],vecinos=[]
for(const c of ediciones){
 const bs=Array.from(grupos(c))
 for(const b of bs)for(const [i,t] of b.entries()){
  const [x,y,z]=b.slice(i+1,i+4)
  if(t.v.includes(578)||['69.10.578','34','771'].includes(t.n)){
   pasos.push({c,ref:t.ref,antes:punto(b,i-1),grupo:t.raw,der:punto(b,i+1),der2:punto(b,i+2),
    aislado4:x?+(signo(x)===4):'NA'})
  }
  if(!x||t.v.at(-1)!==74)continue
  detalle.push({c,ref:t.ref,grupo:t.raw,n:t.n,uno:x.raw,dos:punto(b,i+2),tres:punto(b,i+3),
   ini:es(x)?x.x:0,seg:y?(es(y)?y.x:0):'NA',fin:z?(es(z)?z.x:0):'NA'})
 }
 for(const tipo of ['todos','606.74','607.74','206.74','otros']){
  const a=detalle.filter(t=>t.c===c&&
   (tipo==='todos'||(tipo==='otros'?!['606.74','607.74','206.74'].includes(t.n):tipo===t.n)))
  const b=a.filter(t=>t.seg!=='NA')
  for(const x of [4,50]){
   const i=b.filter(t=>t.ini===x),s=b.filter(t=>t.seg===x),n=s.filter(t=>t.ini!==x)
   totales.push({c,tipo,x,conDos:b.length,primero:i.length,segundo:s.length,alguno:i.length+n.length,
    sinSegundo:a.length-b.length,extras:n.map(t=>t.ref).join(',')||'-'})
  }
 }
}
for(const k of keys){
 if(!['4','50'].includes(val(k))||['-','?'].includes(val(k,-1))||['-','?'].includes(val(k,1)))continue
 const l=val(k,-1).split('.').at(-1),r=val(k,1).split('.')[0]
 if(l===r||['Qv3-035','Rr7-026','Av7-013'].includes(k))
  vecinos.push({ref:k,antes2:val(k,-2),antes:val(k,-1),centro:val(k),der:val(k,1),der2:val(k,2),igual:+(l===r)})
}
assert(totales.every(t=>t.alguno<=t.conDos))
tabla('distancia74',totales)
tabla('distanciaCasos',detalle)
tabla('intermedios74',pasos)
tabla('bordesIguales',vecinos)
