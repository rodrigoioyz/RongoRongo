'use strict'
// B921. Girar la pregunta. Partir de todos los W comunes, sin conocer la dirección.
const {tabla}=require('./base.cjs')
const {datos}=require('./cierresIhe.cjs')
const {ed}=require('./tercera003.cjs')
const {glosa}=require('./tupu.cjs')
const {palabras}=require('./marcasPunta.cjs')
const {opciones}=require('./eleccionPoste.cjs')
const D=[],R=[],F=[]
function orient(a,x,y){
 const i=a.indexOf(x),j=a.indexOf(y)
 return i<0||j<0?'-':i<j?'HR':'RH'
}
function grupo(t,ns){
 const z=[]
 for(let i=1;i<t.xs.length;i++){
  const a=t.xs[i-1],b=t.xs[i]
  if(ns.includes(a)&&b===6)z.push('HR')
  if(a===6&&ns.includes(b))z.push('RH')
 }
 return z.length>1?'mixto':z[0]||'-'
}
for(const c of ed)for(const modo of ['1','11','1y11']){
 const ns=modo==='1y11'?[1,11]:[+modo]
 const M=datos(c).map(({id,g,y})=>{
  const L=g.map(t=>({...t,dir:grupo(t,ns)})).filter(t=>['HR','RH'].includes(t.dir))
  const W=y.map(w=>orient(palabras(w),'henua','rima'))
  const J=W.flatMap((p,j)=>p==='-'?[]:[j+1])
  if(modo==='1y11')for(const t of g.filter(t=>grupo(t,ns)!=='-'))F.push({c,id,ref:t.ref,raw:t.raw,W:t.W,dir:grupo(t,ns)})
  return {id,y,L,W,J}
 })
 for(const r of [0,1,2,3]){
  let n=0,h=0,m=0,rev=0,out=0,min=0,max=0
  for(const {id,y,L,W,J} of M){
   n+=L.length;h+=J.length
   if(!J.length)continue
   const sol=opciones(L.map(t=>t.W),J,r)
   const ac=sol.map(opt=>opt.filter(([i,j])=>L[i].dir===W[j-1]).length)
   m+=sol[0].length;min+=Math.min(...ac);max+=Math.max(...ac)
   if(!id.startsWith('C'))out+=sol[0].length
   rev+=sol[0].filter(([i,j])=>W[j-1]==='RH').length
   if(r===2)for(const j of J){
    const cand=sol.map(q=>q.find(v=>v[1]===j)).map(q=>q?L[q[0]]:null)
    D.push({c,modo,id,W:j,voz:glosa(y[j-1]),orden:W[j-1],posibles:[...new Set(cand.map(t=>t?t.ref+'='+t.raw:'-'))].join(' ')})
   }
  }
  R.push({c,modo,r,graficos:n,orales:h,pares:m,min,max,fueraC:out,RHprimeraOpcion:rev})
 }
}
tabla('paresHenuaRima',D)
tabla('tasaHenuaRima',R)
tabla('graficosHenuaRima',F)
