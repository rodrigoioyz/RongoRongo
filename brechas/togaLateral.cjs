'use strict'
// B909. Buscar los dos marcos laterales completos sin consultar la palabra ni la figura central.
const {tabla}=require('./base.cjs')
const {ed}=require('./tercera003.cjs')
const {datos}=require('./cierresIhe.cjs')
const {S,glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const defs=[{a:8,b:22,u:['ahi'],v:['tapamea','hokohuki']},{a:40,b:5,u:['marama'],v:['hau tea']}]
const G=[],Y=[],P=[],A=[]
function hay(w,l){return l.some(s=>(' '+palabras(w).join(' ')+' ').includes(' '+s+' '))}
for(const c of ed)for(const {a,b,u,v} of defs){
 const marco=a+'-X-'+b
 for(const [id,L] of S[c]){
  const g=L.filter(t=>t.k===1)
  for(let i=0;i+2<g.length;i++){
   const [p,q,r]=g.slice(i,i+3)
   if(p.n===1&&p.x===a&&r.n===1&&r.x===b&&r.g===p.g+2&&q.g===p.g+1&&!L.some(t=>!t.k&&[q.ref,r.ref].includes(t.ref)))G.push({c,id,marco,izq:p.ref,centro:q.ref,oculto:q.raw,der:r.ref})
  }
 }
 for(const {id,y,g} of datos(c)){
  const wy=[],gg=[]
  for(let j=1;j<y.length-1;j++)if(hay(y[j-1],u)&&hay(y[j+1],v)){
   wy.push(j)
   if(c==='T')Y.push({id,marco,W:j+1,izq:glosa(y[j-1]),oculto:glosa(y[j]),der:glosa(y[j+1])})
  }
  for(let i=1;i<g.length-1;i++){
   const p=g[i-1],r=g[i+1]
   if(p.n===1&&r.n===1&&p.x===a&&r.x===b&&p.corte===r.corte)gg.push(i)
  }
  for(const i of gg)for(const j of wy){
   const t=g[i]
   P.push({c,id,marco,izq:g[i-1].raw,centro:t.ref,forma:t.raw,der:g[i+1].raw,W:j+1,proyeccion:t.W,delta:j+1-t.W,
    voz:glosa(y[j]),opcionesG:gg.length,opcionesW:wy.length})
  }
  if(c==='T'&&['Aa1','Ab8'].includes(id)&&gg.length){
   for(const i of gg)for(let h=-3;h<=3;h++)if(g[i+h])for(const j of wy)if(y[j+h])
    A.push({id,h,G:g[i+h].g,forma:g[i+h].raw,W:j+1+h,voz:glosa(y[j+h])})
  }
 }
}
tabla('marcosLaterales',G)
tabla('ventanasLaterales',Y)
tabla('togaLateral',P)
tabla('ampliacionLateral',A)
