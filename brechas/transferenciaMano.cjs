'use strict'
// B893. Aplicar los rótulos b4 sin emplear 004 o 045 como predictor.
const {tabla,assert}=require('./base.cjs')
const {datos,emparejar}=require('./cierresIhe.cjs')
const {palabras}=require('./marcasPunta.cjs')
const fs=require('node:fs')
const b4=fs.readFileSync(__dirname+'/rasgosPunta.tsv','utf8').trim().split(/\r?\n/).slice(1)
 .map(s=>s.split('\t')).filter(t=>t[0]==='b4')
const clase=Object.fromEntries(b4.map(t=>[t[2],t[4]]))
const D=datos('RRC').map(({id,y,g})=>{
 const L=g.filter(t=>clase[t.ref]).map(t=>({...t,forma:clase[t.ref],lejos:g.every(q=>Math.abs(q.W-t.W)>4||!q.xs.some(x=>x===4||x===45))}))
 return {id,y,L}
})
const todos=D.flatMap(t=>t.L)
assert(todos.length===64)
const bases=[...new Set(todos.map(t=>t.x))].sort((a,b)=>a-b)
const mixtas=bases.filter(x=>['D','B'].every(s=>todos.some(t=>t.x===x&&t.forma===s)))
const pruebas={total:()=>true,sinCa6:(t,id)=>id!=='Ca6',sin001:t=>t.x!==1,mixtas:t=>mixtas.includes(t.x),
 lejos:t=>t.lejos,sinC:(t,id)=>id[0]!=='C',...Object.fromEntries(bases.map(x=>['base'+x,t=>t.x===x]))}
const res=[]
for(const [zona,f] of Object.entries(pruebas))for(const w of ['rima','toga'])for(const k of ['D','B','V','X']){
 let P=[1],n=0,obs=0,lineas=0
 for(const {id,y,L} of D){
  const A=L.filter(t=>t.forma===k&&f(t,id)).map(t=>t.W)
  if(!A.length)continue
  const W=y.flatMap((a,j)=>palabras(a).includes(w)?[j+1]:[])
  n+=A.length;lineas++
  const h=Array(A.length+1).fill(0)
  for(let s=0;s<y.length;s++){
   const z=emparejar(A,W.map(t=>1+(t-1+s)%y.length).sort((a,b)=>a-b),2)
   if(!s)obs+=z
   h[z]++
  }
  const p=Array(P.length+A.length).fill(0)
  P.forEach((v,i)=>h.forEach((n,j)=>p[i+j]+=v*n/y.length));P=p
 }
 if(n)res.push({zona,w,k,n,lineas,obs,esp:+P.reduce((s,t,i)=>s+t*i,0).toFixed(4),cola:+P.slice(obs).reduce((s,v)=>s+v,0).toPrecision(6)})
}
tabla('transferenciaMano',res)
// Segundo control: cambiar las etiquetas D y B solo dentro de la misma base.
// Aquí se mide cobertura a dos W por figura, conservando los solapamientos.
const baraja=[]
const combinaciones=(n,k)=>{
 if(k<0||k>n)return 0
 let r=1
 for(let j=1;j<=k;j++)r=r*(n+1-j)/j
 return r
}
let dist=[1],umbral=0
for(const x of mixtas){
 const L=D.flatMap(({y,L})=>L.filter(t=>t.x===x&&['D','B'].includes(t.forma)).map(t=>({d:t.forma==='D',
  hit:y.some((w,i)=>Math.abs(i+1-t.W)<=2&&palabras(w).includes('rima'))})))
 const n=L.length,k=L.filter(t=>t.d).length,h=L.filter(t=>t.hit).length,obs=L.filter(t=>t.hit&&t.d).length
 const tmp=Array(dist.length+k).fill(0)
 for(let i=0;i<=k;i++){
  const m=combinaciones(h,i)*combinaciones(n-h,k-i)
  if(m)baraja.push({base:x,n,D:k,cerca:h,observado:obs,aciertos:i,asignaciones:m})
  dist.forEach((a,j)=>tmp[i+j]+=a*m)
 }
 dist=tmp;umbral+=obs
}
dist.forEach((n,i)=>{if(n)baraja.push({base:'total',n:'-',D:'-',cerca:'-',observado:umbral,aciertos:i,asignaciones:n})})
tabla('barajaMano',baraja)
