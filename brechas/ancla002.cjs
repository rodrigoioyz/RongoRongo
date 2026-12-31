'use strict'
// B816. El lugar se decide por la voz 228 y el grupo 2. 48 sirve de control a la izquierda.
const {tabla,assert}=require('./base.cjs')
const {corpus}=require('./anclaKokore.cjs')
const {grupos,ediciones,unir}=require('./sin074.cjs')
const {keys,val}=require('./basesAccion.cjs')
const serie=[],pares=[],cotejo=[],voz=[]
for(const c of ediciones)for(const b of grupos(c))for(const [i,t] of b.entries()){
 if(unir(b.slice(i,i+4))==='4 2 4 2')serie.push({c,ref:t.ref,previo:b[i-1]?.raw||'-',
  tramo:b.slice(i,i+4).map(t=>t.raw).join(' '),sigue:unir(b.slice(i+4,i+6))||'-'})
}
for(const k of keys){
 const tramo=[0,1,2,3].map(d=>val(k,d)).join(' ')
 if(tramo==='4 2 4 2')serie.push({c:'RRC',ref:k,previo:val(k,-1),tramo,sigue:val(k,4)+' '+val(k,5)})
}
const uno=(a,n)=>a?.length===1&&a[0]===n
for(const {nombre,id,x,y,c} of corpus()){
 const doble=y.flatMap((s,j)=>s.includes(228)&&y[j+2]?.includes(228)?[j]:[])
 for(const j of doble)voz.push({c,id,w:j+1,antes2:y[j-2]?.join('.')||'-',medio:y[j+1].join('.'),
  conAriki:+!!y[j-2]?.includes(48)})
 for(const [i,t] of x.entries()){
  if(!uno(t,2)||!uno(x[i+2],2)||x[i+1].includes(0))continue
  const p=Math.floor((i+.5)*y.length/x.length)
  const cerca=doble.filter(j=>Math.abs(j-p)<=1)
  const completo=uno(x[i-2],99)&&uno(x[i-1],4)&&uno(x[i+1],4)
  pares.push({c,id,ref:nombre+'#'+(i+1),previo:x[i-2]?.join('.')||'-',iz:x[i-1]?.join('.')||'-',
   medio:x[i+1].join('.'),completo:+completo,p:p+1,dobles:doble.map(j=>j+1).join(',')||'-',
   cerca:cerca.map(j=>j+1).join(',')||'-',conAriki:+cerca.some(j=>y[j-2]?.includes(48))})
  if(!completo||doble.length!==1||cerca.length!==1)continue
  const j=doble[0]
  for(let d=-2;d<=4;d++){
   const a=x[i+d],b=y[j+d]
   if(!a||!b)continue
   cotejo.push({c,id,ref:nombre+'#'+(i+d+1),d,grupo:a.join('.'),w:j+d+1,
    oral:b.join('.'),ariki:+b.includes(48),inoino:+b.includes(228),
    hokohuki:+b.includes(176),henua:+(b.includes(6)||b.includes(463))})
  }
 }
}
assert.equal(cotejo.length,28)
tabla('ancla002',cotejo)
tabla('series004002',serie)
tabla('pares002',pares)
tabla('paresInoino',voz)
