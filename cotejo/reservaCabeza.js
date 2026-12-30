'use strict'
const {matrices}=require('./tramo450'),{salida}=require('./base')
const {filas,subconjunto}=require('./cruceCabeza')
const modelos={base:()=>0,A:t=>t.A,B:t=>t.B,AB:t=>2*t.A+t.B,X:t=>t.X,XB:t=>2*t.X+t.B,
 ambos:t=>t.A*t.B,inmediato:t=>t.X*t.B,cualquiera:t=>Number(!!(t.A||t.B))}
function riesgo(z,modelo){
 const grupos=[...new Set(z.map(t=>t.f))].sort()
 const totales={},bloques={}
 for(const t of z){
  const k=modelo(t)
  for(const b of [totales,bloques[t.f]??={}]){
   const par=b[k]??=[0,0]
   par[0]++;par[1]+=t.y
  }
 }
 const partes=grupos.map(f=>{
  let n=0,suma=0,sinEjemplo=0,positivos=0,aciertos=0
  for(const [k,[m,y]] of Object.entries(bloques[f])){
   const [N,Y]=totales[k],p=(Y-y+0.5)/(N-m+1)
   suma+=y*(1-p)**2+(m-y)*p**2
   sinEjemplo+=m*(m===N);n+=m;positivos+=y
   aciertos+=p>0.5?y:p<0.5?m-y:0
  }
  return {f,n,positivos,suma,sinEjemplo,aciertos}
 })
 return {riesgo:partes.reduce((s,t)=>s+t.suma,0)/z.length,
  macro:partes.reduce((s,t)=>s+t.suma/t.n,0)/partes.length,
  aciertos:partes.reduce((s,t)=>s+t.aciertos,0),sinEjemplo:partes.reduce((s,t)=>s+t.sinEjemplo,0),partes}
}
function evaluar(l,breve=false){
 const z=Object.fromEntries(Object.entries(modelos).map(([k,m])=>{
  const {partes,...s}=riesgo(l,m)
  return [k,breve?s:{...s,partes}]
 }))
 return {n:l.length,unos:l.filter(a=>a.y).length,z}
}
function prueba(m,i){
 const l=subconjunto(filas(m),'A'),fig=l.filter(t=>t.fig)
 const parcial=e=>({fig:evaluar(e.filter(t=>t.fig),true),todo:evaluar(e,true)})
 return {fig:evaluar(fig,i!==0),todo:evaluar(l,i!==0),
  sinA:parcial(l.filter(t=>t.f!=='A')),sinHPQ:parcial(l.filter(t=>t.f!=='HPQ')),
  sinC:parcial(l.filter(t=>t.f!=='C')),sin671:parcial(l.filter(t=>t.b!==671))}
}
module.exports={evaluar}
if(require.main===module)salida('reservaCabeza',{datos:matrices.map(prueba)})
