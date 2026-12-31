'use strict'
// B904. Solo las figuras auxiliares identifican el intervalo. El objetivo se lee después.
const {tabla,assert}=require('./base.cjs')
const {S,glosa}=require('./tupu.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const dir=w=>/\brima (ki|i) ruga\b/.test(glosa(w))
const marcos=[],casos=[],controles=[],exterior=[]
for(const c of ed){
 const objetivo=c==='RRC'?760:214
 let total=0,voz=0,directo=0,margen=0,otras=0
 for(const [id,L] of S[c])for(const [i,t] of L.entries())if(t.x===objetivo){
  total++
  if(L[i-1]?.x===1){
   exterior.push({c,id,prev:L[i-1].ref,ref:t.ref,forma:t.raw,unidos:+(L[i-1].g===t.g)})
  }
 }
 for(const {id,g,y} of datos(c)){
  const a=g.flatMap(t=>t.xs.map(x=>({...t,x})))
  for(const [j,w] of y.entries())if(dir(w)){
   const L=g.filter(t=>Math.abs(t.W-j-1)<=2)
   casos.push({c,id,W:j+1,antes:glosa(y[j-1]||[]),direccion:glosa(w),despues:glosa(y[j+1]||[]),G:L.map(t=>t.g+'='+t.raw).join(' '),
    contiene73:+L.some(t=>t.xs.includes(73)),contiene4a6:+L.some(t=>t.raw==='4a.6')})
  }
  for(const [i,t] of a.entries())if(t.x===objetivo){
   voz++
   const hit=y.some((w,j)=>dir(w)&&Math.abs(j+1-t.W)<=2)
   if(a[i-1]?.x===1){directo++;margen+=+hit}else otras+=+hit
  }
  // Patrón gráfico 001 X 700 700 700 Y 700 001 Z. El valor y la igualdad de X,Z son libres.
  for(let i=0;i+8<a.length;i++){
   const l=a.slice(i,i+9)
   if(l[0].corte!==l[8].corte||![1,0,700,700,700,0,700,1,0].every((x,k)=>!x||l[k].x===x))continue
   for(let j=0;j+6<y.length;j++){
    if(!['henua','','kahi','','kahi','henua',''].every((s,k)=>!s||palabras(y[j+k]).includes(s)))continue
    const m=[0,1,2,2,2,3,4,5,6]
    for(let k=0;k<9;k++)marcos.push({c,id,ref:l[k].ref,G:l[k].g,forma:l[k].raw,x:l[k].x,W:j+1+m[k],texto:glosa(y[j+m[k]]),papel:['ancla','X','pez1','pez2','pez3','Y','ancla','ancla','Z'][k]})
   }
  }
 }
 controles.push({c,objetivo,total,conVoz:voz,con001:directo,cercaRuga:margen,sin001:voz-directo,cercaRugaSin001:otras})
}
assert(marcos.length===36&&casos.length===12)
tabla('direccionRima',casos)
tabla('marcoKahi',marcos)
tabla('control214',controles)
tabla('anterior214',exterior)
