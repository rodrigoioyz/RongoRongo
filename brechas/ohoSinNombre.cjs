'use strict'
// B949. Se ocultan los W con los dos nombres anatómicos, cualquiera sea su papel oral.
const {datos,emparejar}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {ed}=require('./tercera003.cjs'),{glosa}=require('./tupu.cjs')
const cond={
 doble:t=>t.xs.filter(Boolean).join('.')==='6.1.6',
 lados:t=>{const a=t.xs.filter(Boolean);return a.length===3&&a[0]===6&&a[2]===6},
 una:t=>t.xs.filter(v=>v===6).length===1,
 pie:t=>t.xs.includes(60),
 pieSolo:t=>t.xs.join('.')==='60',
 manoSola:t=>t.xs.join('.')==='6',
 u:t=>t.xs.join('.')==='26'
}
const Z=[],det=[]
for(const c of ed){
 const D=datos(c)
 for(const [k,fn]of Object.entries(cond))for(const zona of ['todo','sinAa7Bv8'])for(const r of [0,1,2,3]){
  let dist=[1],n=0,hit=0,disp=0,lineas=0,con=0
  for(const {id,g,y}of D){
   if(zona!=='todo'&&['Aa7','Bv8'].includes(id))continue
   const G=g.filter(fn),a=G.map(t=>t.W)
   const U=y.flatMap((w,i)=>/\b(vae|rima)\b/.test(glosa(w))?[]:[{pos:i+1,verbo:w.includes(27)}])
   const W=U.flatMap((t,j)=>t.verbo?[j]:[])
   n+=W.length;disp+=a.length
   if(!W.length||!a.length)continue
   con+=W.length;lineas++
   const h=Array(Math.min(a.length,W.length)+1).fill(0)
   for(let d=0;d<U.length;d++){
    const v=W.map(j=>U[(j+d)%U.length].pos).sort((s,t)=>s-t)
    const z=emparejar(a,v,r)
    if(!d){
     hit+=z
     if(zona==='todo'&&r===2)for(const w of v){
      const K=G.filter(t=>Math.abs(t.W-w)<=r)
      if(K.length)det.push({c,k,id,W:w,voz:glosa(y[w-1]),ref:K.map(t=>t.ref).join('|'),maxLinea:z})
     }
    }
    h[z]++
   }
   const q=Array(dist.length+h.length-1).fill(0)
   dist.forEach((p,i)=>h.forEach((v,j)=>q[i+j]+=p*v/U.length))
   dist=q
  }
  assert(Math.abs(dist.reduce((u,v)=>u+v,0)-1)<1e-8)
  Z.push({c,k,zona,r,n,disp,con,lineas,hit,esp:+dist.reduce((s,p,i)=>s+p*i,0).toFixed(5),cola:+dist.slice(hit).reduce((s,p)=>s+p,0).toPrecision(7)})
 }
}
tabla('ohoSinNombre',Z)
tabla('casosSinNombre',det)
