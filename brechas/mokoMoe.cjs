'use strict'
// B923. Condicionar la prueba a moko. Ocultar moe hasta resolver las posiciones.
const {tabla,assert}=require('./base.cjs')
const {lineas}=require('./vozMoko.cjs')
const {opciones}=require('./eleccionPoste.cjs')
const {glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const R=[],B=[],A=[]
for(const {id,y,g} of lineas){
 const W=y.flatMap((w,i)=>palabras(w).includes('moko')?[i+1]:[])
 const L=g.filter(t=>t.xs.includes(760))
 const o=opciones(L.map(t=>t.W),W,2)
 if(id.startsWith('C'))assert(o.length===1)
 for(const [i,j] of o[0]){
  const t=L[i]
  R.push({id,ref:t.ref,forma:t.raw,con670:+t.xs.includes(670),W:j,voz:glosa(y[j-1]),moe:+palabras(y[j-1]).includes('moe')})
 }
 for(const j of W)if(palabras(y[j-1]).includes('moe'))A.push({id,W:j,voz:glosa(y[j-1])})
 for(const t of g)if(t.xs.includes(670)&&id==='Cb11'){
  B.push({id,ref:t.ref,forma:t.raw,W:t.W,centro:glosa(y[t.W-1]),distancia:Math.min(...y.flatMap((w,k)=>palabras(w).includes('moe')?[Math.abs(k+1-t.W)]:[]))})
 }
}
tabla('mokoMoe',R)
tabla('controlCb11',B)
tabla('ambasVocesMoko',A)
