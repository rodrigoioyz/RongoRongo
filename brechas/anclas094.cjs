'use strict'
// B902. Estimar la posición oral con dos palabras de la izquierda y abrir la cuarta.
const {tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {S,glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const hay=(w,s)=>w&&palabras(w).includes(s)
const X=[],A=[],Y=[],Z=[]
for(const c of ed){
 const voz=datos(c)
 for(const [id,L] of S[c])for(const [j,t] of L.entries()){
  if(t.x!==4)continue
  const [b,a,u]=[L[j-2],L[j-1],L[j+1]]
  if(![45,46].includes(a?.x)&&u?.x!==94)continue
  X.push({c,id,ref:t.ref,antes2:b?.raw||'-',antes1:a?.raw||'-',G:t.raw,sigue:u?.raw||'-',
    prefijo:+(b?.x===1&&[45,46].includes(a?.x)),par:+(u?.x===94)})
 }
 for(const {id,y,g} of voz){
  if(c==='T')for(let j=0;j<y.length;j++){
   if(!hay(y[j],'ihe'))continue
   const previa=+!!hay(y[j-2],'henua'),sigue=+!!hay(y[j+1],'toga')
   if(previa||sigue)Y.push({id,W:j+1,previa,sigue,izq:glosa(y[j-2]||[]),entre:glosa(y[j-1]||[]),ihe:glosa(y[j]),despues:glosa(y[j+1]||[])||'-'})
  }
  for(const [i,t] of g.entries()){
   if(t.xs.includes(94)){
    const W=y.flatMap((w,j)=>hay(w,'toga')&&Math.abs(j+1-t.W)<=2?[j+1]:[])
    Z.push({c,id,ref:t.ref,G:t.raw,centro:t.W,W:W.join(' ')||'-',segmentos:W.map(j=>glosa(y[j-1])).join(' / ')||'-'})
   }
   if(t.x!==4||t.n!==1||![45,46].includes(g[i-1]?.x)||g[i-1].n!==1||g[i-2]?.xs.at(-1)!==1||g[i-2].corte!==t.corte)continue
   // No se utiliza el cuarto dibujo para escoger la ventana.
   const L=g.slice(i-2,i+2)
   assert(L.length===4&&L[3].corte===t.corte)
   const candidatos=[]
   for(let j=2;j<y.length-1;j++){
    if(!hay(y[j-2],'henua')||!hay(y[j],'ihe'))continue
    const dif=L.map((q,k)=>j-1+k-q.W)
    if(dif.slice(0,3).every(x=>Math.abs(x)<=2))candidatos.push({j,dif})
   }
   assert(candidatos.length===1,id)
   for(const {j,dif} of candidatos)for(const [k,q] of L.entries()){
    A.push({c,id,puesto:k+1,G:q.g,ref:q.ref,forma:q.raw,centro:q.W,W:j-1+k,desvio:dif[k],texto:glosa(y[j-2+k])})
   }
  }
 }
}
assert(A.length===32)
tabla('vecinos094',X)
tabla('anclas094',A)
tabla('voz094',Y)
tabla('controles094',Z)
