'use strict'
// B920. Las dos anclas se eligen por lo que sigue, sin filtrar el centro.
const {tabla,assert}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {ed}=require('./tercera003.cjs')
const {glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const A=[],B=[],C=[]
for(const c of ed)for(const {id,g,y} of datos(c)){
 const I=[],J=[]
 for(let i=2;i+5<g.length;i++){
  const a=g.slice(i,i+6)
  if(a[0].x===700&&a[0].n===1&&a[1].x===700&&a[1].n===1&&a[2].raw===a[4].raw&&a[2].x>0&&a[5].x===9&&a[5].n===1&&a[0].corte===a[5].corte)I.push(i)
 }
 for(let j=2;j+4<y.length;j++){
  const a=palabras(y[j])
  if(a.includes('ika')&&a.includes('erua')&&glosa(y[j+1])===glosa(y[j+3])&&palabras(y[j+4]).includes('ragi'))J.push(j)
 }
 if(I.length||J.length)A.push({c,id,G:I.map(i=>g[i].g).join(' '),W:J.map(j=>j+1).join(' ')})
 for(const i of I)for(const j of J){
  const offsets=[-2,-1,0,0,1,2,3,4]
  for(const [k,d] of offsets.entries()){
   const t=g[i-2+k]
   B.push({c,id,ref:t.ref,G:t.g,raw:t.raw,W:j+1+d,texto:glosa(y[j+d])})
  }
  for(const u of [1,2,3]){
   const t=g[i-u]
   C.push({c,id,previos:u,ref:t.ref,forma:t.raw,W:j-1,voz:glosa(y[j-2])})
  }
 }
}
assert(B.length===32)
tabla('anclasEr9',A)
tabla('intervaloEr9',B)
tabla('alternativasEr9',C)
