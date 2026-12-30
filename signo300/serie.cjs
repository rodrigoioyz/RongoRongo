'use strict'
const {T,campo,pd,D1,D2,escribir}=require('./base.cjs')
// No se exige ni el centro siguiente ni la seguridad de los signos posteriores.
const filas=[]
for(const [capa,m] of Object.entries({D1,D2}))for(const [id,g] of m){
 const a=g.flatMap((v,i)=>v.map(x=>({x:Math.abs(x),i})))
 for(const [j,{x,i}] of a.entries()){
  const v=d=>a[j+d]?.x
  if(x!==28||!(v(-1)===3||v(1)===95||v(2)===95))continue
  const fases=v(1)===95?'directa':v(1)===27&&v(2)===95?'con027':'otra'
  const k=fases==='directa'?2:3
  filas.push({capa,ref:id+'#'+(i+1),fases,previo:g[i-1]?.join('.'),
   desde028:g.slice(i,i+6).map(y=>y.join('.')).join(' – '),despues:v(k),posterior:v(k+1)})
 }
}
// Selección de T con el criterio equivalente. Se guardan los campos originales con ? y paréntesis.
const literales=[]
for(const t of T.filter(t=>t.num===28)){
 const ventana=d=>campo.get(pd(t,d))?.txt||''
 const cadena=Array.from({length:7},(_,j)=>ventana(j)).join('-')
 const izq=ventana(-1)
 if(!/(\D|^)0*3[a-zA-Z]*$/.test(izq)&&!/^0*28[a-zA-Z]*[.:-](?:\d+[a-zA-Z]*[.:-])?0*95[a-zA-Z]*(?:[.:-]|$)/.test(cadena))continue
 literales.push({ref:t.id+'#'+t.g,previo:izq,desde028:cadena})
}
escribir({literales,filas},{serie:filas,literales})
