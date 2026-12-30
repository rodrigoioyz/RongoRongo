'use strict'
const {contorno}=require('../variantes/trazos.cjs')
function perfiles(d){
 const s=contorno(d),p=[]
 for(let e=0;e<2;e++){
  const v=s.flatMap(z=>[z[e],z[e+2]])
  p.push([Math.min(...v),Math.max(...v)])
 }
 const escala=Math.max(...p.map(([a,b])=>b-a)),out=[]
 // Eje horizontal -> arriba, abajo. Eje vertical -> izquierda, derecha.
 for(let e=0;e<2;e++){
  const [a,b]=p[e]
  const low=Array(201).fill(-Infinity),high=low.slice()
  for(const z of s){
   const x=z[e],y=z[1-e],u=z[e+2],v=z[3-e]
   if(x===u)continue
   const l=Math.max(0,Math.ceil((Math.min(x,u)-a)*200/(b-a)-1e-7))
   const r=Math.min(200,Math.floor((Math.max(x,u)-a)*200/(b-a)+1e-7))
   for(let i=l;i<=r;i++){
    const h=(y+(v-y)*((a+i*(b-a)/200-x)/(u-x)))/escala
    low[i]=Math.max(low[i],-h);high[i]=Math.max(high[i],h)
   }
  }
  out.push(low,high)
 }
 return out
}
function picos(v){
 const candidatos=[]
 for(let i=1;i<200;i++){
  const z=v[i]
  if(!Number.isFinite(z)||z<=v[i-1]||z<v[i+1])continue
  const descenso=k=>{
   let y=z
   for(let j=1;j<=18;j++){
    const t=v[i+j*k]
    if(!Number.isFinite(t))break
    y=Math.min(y,t)
   }
   return z-y
  }
  const h=Math.min(descenso(1),descenso(-1))
  if(h>=.025)candidatos.push({i,h})
 }
 const validos=[]
 for(const a of candidatos.sort((a,b)=>b.h-a.h||a.i-b.i))
  if(validos.every(b=>Math.abs(a.i-b.i)>11))validos.push(a)
 return validos.map(t=>t.h)
}
module.exports={perfiles,picos}
