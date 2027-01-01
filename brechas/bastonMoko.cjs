'use strict'
// B915. Centrar en 720.76 – 70 sin emplear 214, 760 ni el número de línea.
// El paso adicional exige un único componente de la serie gráfica 700/701.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {S}=require('./tupu.cjs')
const filas=[],contextos=[]
for(const c of ed)for(const [id,L] of S[c]){
 for(const [i,t] of L.entries()){
  if(t.x!==720||t.k!==1||t.n!==2||L[i+1]?.x!==76||L[i+2]?.x!==70||L[i+2].n!==1)continue
  const u=L[i+3],v=L[i+4]
  const valido=+(u?.n===1&&[700,701].includes(u.x)&&v?.k===1)
  filas.push({c,id,ref:t.ref,antes:L[i-1]?.raw||'-',base:t.raw,segundo:L[i+2].raw,tercero:u?.raw||'-',valido,
    objetivo:valido?v.ref:'-',revelado:valido?v.raw:'-',despues:valido?L[i+4+v.n]?.raw||'-':'-'})
  if(valido)for(const q of L.filter(q=>q.k===1&&q.g>=t.g-5&&q.g<=t.g+5))contextos.push({c,id,rel:q.g-v.g,ref:q.ref,raw:q.raw})
 }
}
assert(ed.every(c=>filas.filter(t=>t.c===c&&t.valido).length===1))
tabla('bastonMoko',filas)
tabla('tramoBastonMoko',contextos)
