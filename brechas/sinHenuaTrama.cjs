'use strict'
// B933. Los W con henua/fenua permanecen fijos cuando se busca una partícula fuera de ellos.
const {datos,emparejar}=require('./cierresIhe.cjs'),{tabla,assert}=require('./base.cjs')
const {palabras}=require('./marcasPunta.cjs'),{ed}=require('./tercera003.cjs'),{barra}=require('./matrizTrama.cjs')
const red=x=>+x.toPrecision(8)
function etiquetas(w){
 const v=palabras(w),H=v.some(x=>x==='henua'||x==='fenua'),ki=v.includes('ki'),te=v.includes('te')
 const par=v.some((x,j)=>x==='ki'&&v[j+1]==='te')
 return {H,kiTe:par,ki,te,soloKi:ki&&!par,soloTe:te&&!ki,HsinKi:H&&!ki,HsinTe:H&&!te}
}
function ciclos(L,k,tipo,r,cond){
 let dist=[1],n=0,obs=0,ng=0,nl=0
 for(const {id,g,y,c} of L){
  const G=g.filter(t=>{
   const b=barra(t,c)
   return tipo==='L'?b==='L':tipo==='todas'?!!b:tipo==='P'?b==='P':tipo==='X'?b==='X':!!b&&b!=='L'
  }).map(t=>t.W)
  if(!G.length)continue
  const U=y.map((w,i)=>({...etiquetas(w),w:i+1})).filter(t=>!cond||!t.H)
  const W=U.flatMap((t,j)=>t[k]?[j]:[])
  n+=W.length;ng+=G.length
  if(!W.length)continue
  nl++
  const h=Array(Math.min(W.length,G.length)+1).fill(0)
  for(let s=0;s<U.length;s++){
   const a=W.map(j=>U[(j+s)%U.length].w).sort((u,v)=>u-v)
   const z=emparejar(G,a,r)
   if(!s)obs+=z
   h[z]++
  }
  const b=Array(dist.length+h.length-1).fill(0)
  dist.forEach((p,i)=>h.forEach((q,j)=>b[i+j]+=p*q/U.length))
  dist=b
 }
 assert(Math.abs(dist.reduce((s,p)=>s+p,0)-1)<1e-8)
 return {nl,n,ng,obs,esp:red(dist.reduce((s,p,i)=>s+p*i,0)),cola:red(dist.slice(obs).reduce((s,p)=>s+p,0))}
}
const out=[]
for(const c of ed){
 const a=datos(c).map(t=>({...t,c}))
 for(const zona of ['todo','sinAa2','sinC','sinB','sinE','sinA']){
  const l=a.filter(t=>zona==='todo'||!t.id.startsWith(zona.slice(3)))
  for(const tipo of c==='RRC'?['L','M','P','X','todas']:['L','M','todas'])for(const k of ['kiTe','ki','te','soloKi','soloTe','HsinKi','HsinTe'])for(const r of [0,1,2,3]){
   if(zona!=='todo'&&(r!==2||!['M','L'].includes(tipo)||!['kiTe','HsinKi'].includes(k)))continue
   for(const cond of k.startsWith('H')?[0]:[1,0]){
    // Control sin condicionar: retirar las etiquetas de partículas en W con H, rotar por todos los puestos.
    const L=cond||k.startsWith('H')?l:l.map(t=>({...t,y:t.y.map(w=>etiquetas(w).H?[]:w)}))
    out.push({c,zona,tipo,k,r,cond,...ciclos(L,k,tipo,r,cond)})
   }
  }
 }
}
tabla('sinHenuaTrama',out)
